package com.lkdoubbering.app;

import android.Manifest;
import android.annotation.SuppressLint;
import android.app.Activity;
import android.content.ClipData;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.database.Cursor;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.media.MediaScannerConnection;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.provider.OpenableColumns;
import android.provider.Settings;
import android.util.Base64;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.CookieManager;
import android.webkit.JavascriptInterface;
import android.webkit.PermissionRequest;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Button;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;

import androidx.activity.OnBackPressedCallback;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import androidx.core.content.FileProvider;
import androidx.webkit.WebViewAssetLoader;

import org.json.JSONObject;

import java.io.File;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class MainActivity extends AppCompatActivity {

    private static final String APP_URL = "https://lk-doubbering-pv9n.vercel.app/";
    private static final String APP_HOST = "lk-doubbering-pv9n.vercel.app";
    private static final String OFFLINE_HOST = "appassets.androidplatform.net";
    private static final String OFFLINE_APP_URL = "https://appassets.androidplatform.net/assets/www/index.html";
    private static final String DEFAULT_APK_UPDATE_URL = "https://github.com/oneclick310/lk-doubbering/releases/download/v1.0.0-apk/LK-Doubbering.apk";
    private static final int REQ_MEDIA_PERMS = 2001;

    private WebView webView;
    private WebViewAssetLoader assetLoader;
    private volatile boolean loadedOfflineAssets = false;
    private ProgressBar loadingBar;
    private LinearLayout errorOverlay;
    private ValueCallback<Uri[]> pendingFileCallback;
    private long lastBackPressMs = 0L;
    private final ExecutorService ioExecutor = Executors.newSingleThreadExecutor();
    private final ExecutorService updateExecutor = Executors.newSingleThreadExecutor();
    private Bitmap transparentPoster;
    private volatile boolean isUpdatingApk = false;
    private File pendingUpdateApkFile = null;

    private final ActivityResultLauncher<Intent> unknownSourcesLauncher =
            registerForActivityResult(new ActivityResultContracts.StartActivityForResult(), result -> {
                File apk = pendingUpdateApkFile;
                pendingUpdateApkFile = null;
                if (apk == null || !apk.exists()) return;
                if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O || getPackageManager().canRequestPackageInstalls()) {
                    launchApkInstaller(apk);
                } else {
                    emitUpdateProgress("error", 0, "0.0", "0.0", "សូមអនុញ្ញាតសិទ្ធិដំឡើងកម្មវិធី (Allow from this source) រួចចុចម្តងទៀត។");
                }
            });

    private static class SaveSession {
        final String fileName;
        final String mimeType;
        final OutputStream out;
        final Uri mediaUri;
        final File legacyFile;

        SaveSession(String fileName, String mimeType, OutputStream out, Uri mediaUri, File legacyFile) {
            this.fileName = fileName;
            this.mimeType = mimeType;
            this.out = out;
            this.mediaUri = mediaUri;
            this.legacyFile = legacyFile;
        }
    }

    private final Map<String, SaveSession> saveSessions = new ConcurrentHashMap<>();

    private final ActivityResultLauncher<Intent> filePickerLauncher =
            registerForActivityResult(new ActivityResultContracts.StartActivityForResult(), result -> {
                ValueCallback<Uri[]> callback = pendingFileCallback;
                pendingFileCallback = null;
                if (callback == null) return;

                if (result.getResultCode() != Activity.RESULT_OK || result.getData() == null) {
                    callback.onReceiveValue(null);
                    return;
                }

                Intent data = result.getData();
                List<Uri> pickedUris = new ArrayList<>();
                ClipData clipData = data.getClipData();
                if (clipData != null && clipData.getItemCount() > 0) {
                    for (int i = 0; i < clipData.getItemCount(); i++) {
                        Uri u = clipData.getItemAt(i).getUri();
                        if (u != null) pickedUris.add(u);
                    }
                } else if (data.getData() != null) {
                    pickedUris.add(data.getData());
                }

                if (pickedUris.isEmpty()) {
                    callback.onReceiveValue(null);
                    return;
                }

                // Copy picked content:// URIs into a direct seekable local cache file so older Android
                // OEM WebViews (Xiaomi/MIUI, Oppo, Vivo, Android 7-11) NEVER get stuck at 00:00!
                ioExecutor.execute(() -> {
                    List<Uri> resolved = copyPickedUrisToLocalCache(pickedUris);
                    runOnUiThread(() -> {
                        if (resolved.isEmpty()) {
                            callback.onReceiveValue(pickedUris.toArray(new Uri[0]));
                        } else {
                            callback.onReceiveValue(resolved.toArray(new Uri[0]));
                        }
                    });
                });
            });

    private List<Uri> copyPickedUrisToLocalCache(List<Uri> sourceUris) {
        List<Uri> out = new ArrayList<>();
        File cacheDir = new File(getCacheDir(), "lk_picked");
        if (cacheDir.exists()) {
            File[] oldFiles = cacheDir.listFiles();
            if (oldFiles != null) {
                for (File f : oldFiles) {
                    try { f.delete(); } catch (Exception ignored) {}
                }
            }
        } else {
            cacheDir.mkdirs();
        }

        ContentResolver resolver = getContentResolver();
        int idx = 0;
        for (Uri srcUri : sourceUris) {
            idx++;
            if (srcUri == null) continue;
            if ("file".equalsIgnoreCase(srcUri.getScheme())) {
                out.add(srcUri);
                continue;
            }
            try {
                String displayName = queryDisplayName(resolver, srcUri);
                if (displayName == null || displayName.trim().isEmpty()) {
                    String mime = resolver.getType(srcUri);
                    String ext = ".mp4";
                    if (mime != null && mime.startsWith("image/")) ext = ".png";
                    else if (mime != null && mime.contains("subrip")) ext = ".srt";
                    displayName = "video_" + idx + ext;
                }
                displayName = displayName.replaceAll("[\\\\/:*?\"<>|]", "_");

                File dst = new File(cacheDir, displayName);
                if (dst.exists()) {
                    dst = new File(cacheDir, idx + "_" + displayName);
                }

                try (InputStream in = resolver.openInputStream(srcUri);
                     OutputStream os = new FileOutputStream(dst)) {
                    if (in == null) {
                        out.add(srcUri);
                        continue;
                    }
                    byte[] buf = new byte[64 * 1024];
                    int len;
                    while ((len = in.read(buf)) != -1) {
                        os.write(buf, 0, len);
                    }
                    os.flush();
                }

                if (dst.length() > 0) {
                    out.add(Uri.fromFile(dst));
                } else {
                    out.add(srcUri);
                }
            } catch (Exception e) {
                out.add(srcUri);
            }
        }
        return out;
    }

    private String queryDisplayName(ContentResolver resolver, Uri uri) {
        Cursor cursor = null;
        try {
            cursor = resolver.query(uri, new String[]{OpenableColumns.DISPLAY_NAME}, null, null, null);
            if (cursor != null && cursor.moveToFirst()) {
                int col = cursor.getColumnIndex(OpenableColumns.DISPLAY_NAME);
                if (col >= 0) return cursor.getString(col);
            }
        } catch (Exception ignored) {
        } finally {
            if (cursor != null) {
                try { cursor.close(); } catch (Exception ignored) {}
            }
        }
        return null;
    }

    private void requestMediaPermissionsIfNeeded() {
        List<String> needed = new ArrayList<>();
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.READ_MEDIA_VIDEO)
                    != PackageManager.PERMISSION_GRANTED) {
                needed.add(Manifest.permission.READ_MEDIA_VIDEO);
            }
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.READ_MEDIA_IMAGES)
                    != PackageManager.PERMISSION_GRANTED) {
                needed.add(Manifest.permission.READ_MEDIA_IMAGES);
            }
        } else {
            if (ContextCompat.checkSelfPermission(this, Manifest.permission.READ_EXTERNAL_STORAGE)
                    != PackageManager.PERMISSION_GRANTED) {
                needed.add(Manifest.permission.READ_EXTERNAL_STORAGE);
            }
            if (Build.VERSION.SDK_INT <= Build.VERSION_CODES.P
                    && ContextCompat.checkSelfPermission(this, Manifest.permission.WRITE_EXTERNAL_STORAGE)
                    != PackageManager.PERMISSION_GRANTED) {
                needed.add(Manifest.permission.WRITE_EXTERNAL_STORAGE);
            }
        }
        if (!needed.isEmpty()) {
            ActivityCompat.requestPermissions(this, needed.toArray(new String[0]), REQ_MEDIA_PERMS);
        }
    }

    @SuppressLint({"SetJavaScriptEnabled", "JavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        transparentPoster = Bitmap.createBitmap(1, 1, Bitmap.Config.ARGB_8888);
        transparentPoster.eraseColor(Color.TRANSPARENT);

        FrameLayout root = new FrameLayout(this);
        root.setBackgroundColor(Color.parseColor("#060913"));

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#060913"));
        webView.setLayerType(View.LAYER_TYPE_HARDWARE, null);
        webView.setLongClickable(false);
        webView.setOnLongClickListener(v -> true);
        webView.setHapticFeedbackEnabled(false);
        root.addView(webView, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));

        loadingBar = new ProgressBar(this, null, android.R.attr.progressBarStyleHorizontal);
        loadingBar.setIndeterminate(false);
        loadingBar.setMax(100);
        FrameLayout.LayoutParams barParams = new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                8,
                Gravity.TOP
        );
        root.addView(loadingBar, barParams);

        errorOverlay = buildOfflineOverlay();
        errorOverlay.setVisibility(View.GONE);
        root.addView(errorOverlay, new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));

        setContentView(root);

        assetLoader = new WebViewAssetLoader.Builder()
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        configureWebView();
        requestMediaPermissionsIfNeeded();

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (webView.canGoBack()) {
                    webView.goBack();
                } else {
                    long now = System.currentTimeMillis();
                    if (now - lastBackPressMs < 2000) {
                        finish();
                    } else {
                        lastBackPressMs = now;
                        Toast.makeText(MainActivity.this, "ចុចម្តងទៀតដើម្បីចាកចេញ (Press back again to exit)", Toast.LENGTH_SHORT).show();
                    }
                }
            }
        });

        if (savedInstanceState != null) {
            webView.restoreState(savedInstanceState);
        } else {
            loadStudioSmart();
        }
    }

    private boolean isNetworkAvailable() {
        try {
            ConnectivityManager cm = (ConnectivityManager) getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm == null) return false;
            Network active = cm.getActiveNetwork();
            if (active == null) return false;
            NetworkCapabilities caps = cm.getNetworkCapabilities(active);
            return caps != null && caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
        } catch (Exception e) {
            return false;
        }
    }

    private void loadStudioSmart() {
        if (isNetworkAvailable()) {
            loadedOfflineAssets = false;
            webView.getSettings().setCacheMode(WebSettings.LOAD_DEFAULT);
            webView.loadUrl(APP_URL);
        } else {
            loadBundledOfflineStudio();
        }
    }

    private void loadBundledOfflineStudio() {
        loadedOfflineAssets = true;
        errorOverlay.setVisibility(View.GONE);
        webView.getSettings().setCacheMode(WebSettings.LOAD_CACHE_ELSE_NETWORK);
        webView.loadUrl(OFFLINE_APP_URL);
    }

    private LinearLayout buildOfflineOverlay() {
        LinearLayout box = new LinearLayout(this);
        box.setOrientation(LinearLayout.VERTICAL);
        box.setGravity(Gravity.CENTER);
        box.setBackgroundColor(Color.parseColor("#060913"));
        box.setPadding(64, 64, 64, 64);

        TextView title = new TextView(this);
        title.setText("LK Doubbering");
        title.setTextColor(Color.parseColor("#38BDF8"));
        title.setTextSize(22f);
        title.setGravity(Gravity.CENTER);

        TextView msg = new TextView(this);
        msg.setText("អ្នកអាចបើកប្រើរបៀប Offline (No Internet) ភ្លាមៗបាន\nOpen Offline Studio immediately or retry online.");
        msg.setTextColor(Color.parseColor("#CBD5E1"));
        msg.setTextSize(14f);
        msg.setGravity(Gravity.CENTER);
        msg.setPadding(0, 24, 0, 40);

        Button offlineBtn = new Button(this);
        offlineBtn.setText("📡 បើករបៀប Offline (No Internet)");
        offlineBtn.setAllCaps(false);
        offlineBtn.setBackgroundColor(Color.parseColor("#10B981"));
        offlineBtn.setTextColor(Color.WHITE);
        offlineBtn.setOnClickListener(v -> loadBundledOfflineStudio());

        Button retryBtn = new Button(this);
        retryBtn.setText("សាកល្បង Online ម្តងទៀត (Retry)");
        retryBtn.setAllCaps(false);
        retryBtn.setBackgroundColor(Color.parseColor("#0EA5E9"));
        retryBtn.setTextColor(Color.WHITE);
        retryBtn.setOnClickListener(v -> {
            errorOverlay.setVisibility(View.GONE);
            loadStudioSmart();
        });

        box.addView(title);
        box.addView(msg);
        box.addView(offlineBtn);
        box.addView(retryBtn);
        return box;
    }

    @SuppressLint({"SetJavaScriptEnabled", "JavascriptInterface"})
    @SuppressWarnings("deprecation")
    private void configureWebView() {
        WebSettings s = webView.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setDatabaseEnabled(true);
        s.setAllowFileAccess(true);
        s.setAllowContentAccess(true);
        s.setAllowFileAccessFromFileURLs(true);
        s.setAllowUniversalAccessFromFileURLs(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setMixedContentMode(WebSettings.MIXED_CONTENT_COMPATIBILITY_MODE);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setBuiltInZoomControls(false);
        s.setDisplayZoomControls(false);
        s.setCacheMode(isNetworkAvailable() ? WebSettings.LOAD_DEFAULT : WebSettings.LOAD_CACHE_ELSE_NETWORK);

        CookieManager.getInstance().setAcceptCookie(true);
        CookieManager.getInstance().setAcceptThirdPartyCookies(webView, true);

        webView.addJavascriptInterface(new AndroidFileBridge(), "AndroidBridge");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                if (assetLoader != null && request != null && request.getUrl() != null) {
                    Uri u = request.getUrl();
                    if (OFFLINE_HOST.equalsIgnoreCase(u.getHost())) {
                        // Strip query string (?v=...) so bundled local assets always match offline!
                        Uri cleanUri = u.buildUpon().clearQuery().build();
                        WebResourceResponse resp = assetLoader.shouldInterceptRequest(cleanUri);
                        if (resp != null) return resp;
                    }
                }
                return super.shouldInterceptRequest(view, request);
            }

            @Override
            public void onPageStarted(WebView view, String url, Bitmap favicon) {
                loadingBar.setVisibility(View.VISIBLE);
                errorOverlay.setVisibility(View.GONE);
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                loadingBar.setVisibility(View.GONE);
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                if (request != null && request.isForMainFrame()) {
                    loadingBar.setVisibility(View.GONE);
                    // Automatically open bundled Offline Studio seamlessly whenever online URL is unreachable!
                    if (!loadedOfflineAssets) {
                        loadBundledOfflineStudio();
                    } else {
                        errorOverlay.setVisibility(View.VISIBLE);
                    }
                }
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request != null ? request.getUrl() : null;
                if (uri == null) return false;
                String scheme = uri.getScheme();
                if ("http".equals(scheme) || "https".equals(scheme)) {
                    String host = uri.getHost();
                    if (host != null && (host.equals(APP_HOST) || host.equals(OFFLINE_HOST) || host.endsWith(".vercel.app"))) {
                        return false;
                    }
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, uri));
                        return true;
                    } catch (Exception ignored) {
                        return false;
                    }
                }
                return false;
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public Bitmap getDefaultVideoPoster() {
                // Eliminates Android WebView's giant white/grey oval Play button placeholder on <video>!
                return transparentPoster;
            }

            @Override
            public void onProgressChanged(WebView view, int newProgress) {
                loadingBar.setProgress(newProgress);
                if (newProgress >= 100) {
                    loadingBar.setVisibility(View.GONE);
                }
            }

            @Override
            public void onPermissionRequest(PermissionRequest request) {
                if (request != null) {
                    runOnUiThread(() -> request.grant(request.getResources()));
                }
            }

            @Override
            public boolean onShowFileChooser(
                    WebView view,
                    ValueCallback<Uri[]> filePathCallback,
                    FileChooserParams fileChooserParams
            ) {
                if (pendingFileCallback != null) {
                    pendingFileCallback.onReceiveValue(null);
                }
                pendingFileCallback = filePathCallback;

                Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                intent.addCategory(Intent.CATEGORY_OPENABLE);
                intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);

                String[] acceptTypes = fileChooserParams != null ? fileChooserParams.getAcceptTypes() : null;
                String primaryMime = "*/*";
                List<String> validMimes = new ArrayList<>();
                if (acceptTypes != null) {
                    for (String raw : acceptTypes) {
                        if (raw == null) continue;
                        for (String part : raw.split(",")) {
                            String trimmed = part.trim();
                            if (trimmed.contains("/")) {
                                validMimes.add(trimmed);
                            }
                        }
                    }
                }

                if (validMimes.size() == 1) {
                    primaryMime = validMimes.get(0);
                } else if (validMimes.size() > 1) {
                    boolean allVideo = true;
                    boolean allImage = true;
                    for (String m : validMimes) {
                        if (!m.startsWith("video/")) allVideo = false;
                        if (!m.startsWith("image/")) allImage = false;
                    }
                    if (allVideo) primaryMime = "video/*";
                    else if (allImage) primaryMime = "image/*";
                    else {
                        primaryMime = "*/*";
                        intent.putExtra(Intent.EXTRA_MIME_TYPES, validMimes.toArray(new String[0]));
                    }
                }

                intent.setType(primaryMime);
                if (fileChooserParams != null
                        && fileChooserParams.getMode() == FileChooserParams.MODE_OPEN_MULTIPLE) {
                    intent.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true);
                }

                try {
                    Intent chooser = Intent.createChooser(intent, "ជ្រើសរើសឯកសារ (Select Files)");
                    filePickerLauncher.launch(chooser);
                    return true;
                } catch (Exception ex) {
                    pendingFileCallback = null;
                    return false;
                }
            }
        });
    }

    private class AndroidFileBridge {
        @JavascriptInterface
        public String beginFileSave(String fileName, String mimeType) {
            try {
                String safeName = (fileName == null || fileName.trim().isEmpty())
                        ? ("LK_Doubbering_" + System.currentTimeMillis() + ".mp4")
                        : fileName.replaceAll("[\\\\/:*?\"<>|]", "_");
                String safeMime = (mimeType == null || mimeType.trim().isEmpty())
                        ? "video/mp4"
                        : mimeType.trim();

                String sessionId = UUID.randomUUID().toString();
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    ContentResolver resolver = getContentResolver();
                    ContentValues values = new ContentValues();
                    values.put(MediaStore.MediaColumns.DISPLAY_NAME, safeName);
                    values.put(MediaStore.MediaColumns.MIME_TYPE, safeMime);
                    values.put(MediaStore.MediaColumns.IS_PENDING, 1);

                    Uri collection;
                    if (safeMime.startsWith("video/")) {
                        values.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_MOVIES + "/LK Doubbering");
                        collection = MediaStore.Video.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY);
                    } else if (safeMime.startsWith("audio/")) {
                        values.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_MUSIC + "/LK Doubbering");
                        collection = MediaStore.Audio.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY);
                    } else {
                        values.put(MediaStore.MediaColumns.RELATIVE_PATH, Environment.DIRECTORY_DOWNLOADS + "/LK Doubbering");
                        collection = MediaStore.Downloads.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY);
                    }

                    Uri uri = resolver.insert(collection, values);
                    if (uri == null) return "";
                    OutputStream os = resolver.openOutputStream(uri, "w");
                    if (os == null) return "";
                    saveSessions.put(sessionId, new SaveSession(safeName, safeMime, os, uri, null));
                    return sessionId;
                } else {
                    String dirType = safeMime.startsWith("video/")
                            ? Environment.DIRECTORY_MOVIES
                            : Environment.DIRECTORY_DOWNLOADS;
                    File parent = new File(Environment.getExternalStoragePublicDirectory(dirType), "LK Doubbering");
                    if (!parent.exists()) parent.mkdirs();
                    File outFile = new File(parent, safeName);
                    OutputStream os = new FileOutputStream(outFile);
                    saveSessions.put(sessionId, new SaveSession(safeName, safeMime, os, null, outFile));
                    return sessionId;
                }
            } catch (Exception e) {
                return "";
            }
        }

        @JavascriptInterface
        public boolean appendFileChunk(String sessionId, String base64Chunk) {
            if (sessionId == null || base64Chunk == null) return false;
            SaveSession session = saveSessions.get(sessionId);
            if (session == null) return false;
            try {
                byte[] bytes = Base64.decode(base64Chunk, Base64.DEFAULT);
                session.out.write(bytes);
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public String finishFileSave(String sessionId) {
            if (sessionId == null) return "";
            SaveSession session = saveSessions.remove(sessionId);
            if (session == null) return "";
            try {
                session.out.flush();
                session.out.close();

                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && session.mediaUri != null) {
                    ContentValues doneVals = new ContentValues();
                    doneVals.put(MediaStore.MediaColumns.IS_PENDING, 0);
                    getContentResolver().update(session.mediaUri, doneVals, null, null);
                } else if (session.legacyFile != null) {
                    MediaScannerConnection.scanFile(
                            MainActivity.this,
                            new String[]{session.legacyFile.getAbsolutePath()},
                            new String[]{session.mimeType},
                            null
                    );
                }

                runOnUiThread(() -> Toast.makeText(
                        MainActivity.this,
                        "✅ បានរក្សាទុក: " + session.fileName,
                        Toast.LENGTH_LONG
                ).show());
                return session.fileName;
            } catch (Exception e) {
                return "";
            }
        }

        @JavascriptInterface
        public void cancelFileSave(String sessionId) {
            if (sessionId == null) return;
            SaveSession session = saveSessions.remove(sessionId);
            if (session == null) return;
            try { session.out.close(); } catch (Exception ignored) {}
            try {
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q && session.mediaUri != null) {
                    getContentResolver().delete(session.mediaUri, null, null);
                } else if (session.legacyFile != null) {
                    session.legacyFile.delete();
                }
            } catch (Exception ignored) {}
        }

        @JavascriptInterface
        public String getAppVersion() {
            try {
                String name = getPackageManager().getPackageInfo(getPackageName(), 0).versionName;
                if (name != null && !name.trim().isEmpty()) {
                    return name.startsWith("v") ? name : ("v" + name);
                }
            } catch (Exception ignored) {}
            return "v0.0.10";
        }

        @JavascriptInterface
        public int getAppVersionCode() {
            try {
                PackageInfo info = getPackageManager().getPackageInfo(getPackageName(), 0);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
                    return (int) info.getLongVersionCode();
                } else {
                    @SuppressWarnings("deprecation")
                    int code = info.versionCode;
                    return code;
                }
            } catch (Exception ignored) {}
            return 6;
        }

        @JavascriptInterface
        public boolean startInAppApkUpdate(String apkUrl) {
            if (isUpdatingApk) {
                emitUpdateProgress("downloading", 1, "0.0", "0.0", "កំពុងទាញយក APK រួចហើយ សូមរង់ចាំបន្តិច...");
                return true;
            }
            final String targetUrl = (apkUrl == null || apkUrl.trim().isEmpty())
                    ? DEFAULT_APK_UPDATE_URL
                    : apkUrl.trim();
            if (!targetUrl.startsWith("https://")) {
                emitUpdateProgress("error", 0, "0.0", "0.0", "URL ទាញយកមិនត្រឹមត្រូវ។");
                return false;
            }
            isUpdatingApk = true;
            emitUpdateProgress("downloading", 2, "0.0", "0.0", "កំពុងភ្ជាប់ដើម្បីទាញយក APK ជំនាន់ថ្មីក្នុងកម្មវិធី...");
            updateExecutor.execute(() -> downloadAndInstallApk(targetUrl));
            return true;
        }

        @JavascriptInterface
        public String getCacheSizeMB() {
            try {
                long bytes = computeDirSizeBytes(getCacheDir());
                double mb = bytes / (1024.0 * 1024.0);
                return String.format(Locale.US, "%.1f", mb);
            } catch (Exception e) {
                return "0.0";
            }
        }

        @JavascriptInterface
        public String clearVideoCache() {
            try {
                long before = computeDirSizeBytes(getCacheDir());
                File pickedDir = new File(getCacheDir(), "lk_picked");
                deleteDirContents(pickedDir);
                File updatesDir = new File(getCacheDir(), "apk_updates");
                deleteDirContents(updatesDir);
                runOnUiThread(() -> {
                    try {
                        if (webView != null) webView.clearCache(true);
                    } catch (Exception ignored) {}
                });
                long after = computeDirSizeBytes(getCacheDir());
                double freedMb = Math.max(0L, before - after) / (1024.0 * 1024.0);
                return String.format(Locale.US, "%.1f", freedMb);
            } catch (Exception e) {
                return "0.0";
            }
        }

        @JavascriptInterface
        public void openExternalUrl(String url) {
            if (url == null || url.trim().isEmpty()) return;
            final String clean = url.trim();
            if (!clean.startsWith("https://") && !clean.startsWith("http://")) return;
            runOnUiThread(() -> {
                try {
                    Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(clean));
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    startActivity(intent);
                } catch (Exception ignored) {}
            });
        }
    }

    private void emitUpdateProgress(String state, int percent, String downloadedMb, String totalMb, String message) {
        runOnUiThread(() -> {
            if (webView == null) return;
            try {
                JSONObject obj = new JSONObject();
                obj.put("state", state);
                obj.put("percent", Math.max(0, Math.min(100, percent)));
                obj.put("downloadedMB", downloadedMb);
                obj.put("totalMB", totalMb);
                obj.put("message", message);
                String js = "window.onApkUpdateProgress && window.onApkUpdateProgress(" + obj.toString() + ");";
                webView.evaluateJavascript(js, null);
            } catch (Exception ignored) {}
        });
    }

    private void downloadAndInstallApk(String startUrl) {
        HttpURLConnection conn = null;
        try {
            File updateDir = new File(getCacheDir(), "apk_updates");
            if (!updateDir.exists()) updateDir.mkdirs();
            File partFile = new File(updateDir, "LK-Doubbering-update.apk.part");
            File finalFile = new File(updateDir, "LK-Doubbering-update.apk");
            if (partFile.exists()) partFile.delete();

            String currentUrl = startUrl;
            int redirects = 0;
            while (redirects < 8) {
                URL u = new URL(currentUrl);
                conn = (HttpURLConnection) u.openConnection();
                conn.setInstanceFollowRedirects(false);
                conn.setConnectTimeout(15000);
                conn.setReadTimeout(30000);
                conn.setRequestProperty("User-Agent", "LK-Doubbering-Android/1.0.3");
                conn.setRequestProperty("Accept", "application/vnd.android.package-archive, application/octet-stream, */*");
                int code = conn.getResponseCode();
                if (code == HttpURLConnection.HTTP_MOVED_PERM
                        || code == HttpURLConnection.HTTP_MOVED_TEMP
                        || code == HttpURLConnection.HTTP_SEE_OTHER
                        || code == 307 || code == 308) {
                    String next = conn.getHeaderField("Location");
                    conn.disconnect();
                    conn = null;
                    if (next == null || next.trim().isEmpty()) {
                        throw new RuntimeException("Redirect missing Location header");
                    }
                    currentUrl = new URL(u, next).toString();
                    redirects++;
                    continue;
                }
                if (code < 200 || code >= 300) {
                    throw new RuntimeException("HTTP " + code);
                }
                break;
            }

            if (conn == null) {
                throw new RuntimeException("Too many redirects");
            }

            long totalBytes = conn.getContentLengthLong();
            String totalStr = totalBytes > 0
                    ? String.format(Locale.US, "%.1f", totalBytes / (1024.0 * 1024.0))
                    : "?";

            long downloaded = 0L;
            int lastPct = 2;
            long lastEmitMs = 0L;

            try (InputStream in = conn.getInputStream();
                 OutputStream out = new FileOutputStream(partFile)) {
                byte[] buf = new byte[32 * 1024];
                int len;
                while ((len = in.read(buf)) != -1) {
                    out.write(buf, 0, len);
                    downloaded += len;
                    long now = System.currentTimeMillis();
                    int pct = totalBytes > 0
                            ? (int) Math.min(99L, Math.max(3L, (downloaded * 100L) / totalBytes))
                            : Math.min(95, lastPct + 1);
                    if (pct != lastPct || (now - lastEmitMs) > 250) {
                        lastPct = pct;
                        lastEmitMs = now;
                        String dlStr = String.format(Locale.US, "%.1f", downloaded / (1024.0 * 1024.0));
                        emitUpdateProgress(
                                "downloading",
                                pct,
                                dlStr,
                                totalStr,
                                "កំពុងទាញយក APK ក្នុងកម្មវិធី... " + pct + "% (" + dlStr + " / " + totalStr + " MB)"
                        );
                    }
                }
                out.flush();
            }

            if (partFile.length() < 100_000L) {
                throw new RuntimeException("ឯកសារ APK មិនពេញលេញ (" + partFile.length() + " bytes)");
            }

            if (finalFile.exists()) finalFile.delete();
            if (!partFile.renameTo(finalFile)) {
                throw new RuntimeException("Cannot finalize downloaded APK file");
            }

            String doneMb = String.format(Locale.US, "%.1f", finalFile.length() / (1024.0 * 1024.0));
            emitUpdateProgress("installing", 100, doneMb, doneMb, "ទាញយករួចរាល់ 100%! កំពុងបើកផ្ទាំងដំឡើង Update...");

            runOnUiThread(() -> requestInstallApk(finalFile));
        } catch (Exception e) {
            emitUpdateProgress("error", 0, "0.0", "0.0", "ទាញយកបរាជ័យ៖ " + (e.getMessage() != null ? e.getMessage() : "សូមពិនិត្យអ៊ីនធឺណិត"));
        } finally {
            if (conn != null) {
                try { conn.disconnect(); } catch (Exception ignored) {}
            }
            isUpdatingApk = false;
        }
    }

    private void requestInstallApk(File apkFile) {
        if (apkFile == null || !apkFile.exists()) {
            emitUpdateProgress("error", 0, "0.0", "0.0", "រកមិនឃើញឯកសារ APK សម្រាប់ដំឡើង។");
            return;
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O && !getPackageManager().canRequestPackageInstalls()) {
            pendingUpdateApkFile = apkFile;
            emitUpdateProgress("permission", 100, "", "", "សូមបើកសិទ្ធិ «Allow from this source» រួចត្រឡប់មកវិញដើម្បីដំឡើង Update!");
            try {
                Intent permIntent = new Intent(
                        Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES,
                        Uri.parse("package:" + getPackageName())
                );
                unknownSourcesLauncher.launch(permIntent);
            } catch (Exception ex) {
                launchApkInstaller(apkFile);
            }
            return;
        }
        launchApkInstaller(apkFile);
    }

    private void launchApkInstaller(File apkFile) {
        try {
            Uri apkUri = FileProvider.getUriForFile(
                    this,
                    getPackageName() + ".fileprovider",
                    apkFile
            );
            Intent installIntent = new Intent(Intent.ACTION_VIEW);
            installIntent.setDataAndType(apkUri, "application/vnd.android.package-archive");
            installIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            installIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            startActivity(installIntent);
            emitUpdateProgress("done", 100, "", "", "✅ បានបើកផ្ទាំងដំឡើង Update រួចរាល់! សូមចុច Update / Install។");
        } catch (Exception e) {
            emitUpdateProgress("error", 0, "0.0", "0.0", "មិនអាចបើកផ្ទាំងដំឡើងបាន៖ " + e.getMessage());
        }
    }

    private long computeDirSizeBytes(File dir) {
        if (dir == null || !dir.exists()) return 0L;
        if (dir.isFile()) return dir.length();
        long total = 0L;
        File[] children = dir.listFiles();
        if (children != null) {
            for (File child : children) {
                total += computeDirSizeBytes(child);
            }
        }
        return total;
    }

    private void deleteDirContents(File dir) {
        if (dir == null || !dir.exists()) return;
        File[] children = dir.listFiles();
        if (children == null) return;
        for (File child : children) {
            try {
                if (child.isDirectory()) deleteDirContents(child);
                child.delete();
            } catch (Exception ignored) {}
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        if (webView != null) webView.saveState(outState);
    }

    @Override
    protected void onDestroy() {
        ioExecutor.shutdownNow();
        updateExecutor.shutdownNow();
        for (String id : new ArrayList<>(saveSessions.keySet())) {
            SaveSession s = saveSessions.remove(id);
            if (s != null) {
                try { s.out.close(); } catch (Exception ignored) {}
            }
        }
        super.onDestroy();
    }
}
