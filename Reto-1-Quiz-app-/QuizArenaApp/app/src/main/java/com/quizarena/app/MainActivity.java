package com.quizarena.app;

import android.annotation.SuppressLint;
import android.os.Bundle;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import androidx.appcompat.app.AppCompatActivity;

public class MainActivity extends AppCompatActivity {

    private WebView webView;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);

        webView = findViewById(R.id.webview);

        WebSettings settings = webView.getSettings();
        // JavaScript necesario para toda la lógica del quiz
        settings.setJavaScriptEnabled(true);
        // Permite que localStorage funcione dentro del WebView
        settings.setDomStorageEnabled(true);
        // Permite cargar recursos mixtos (fuentes, SheetJS desde CDN)
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
        // Zoom desactivado para experiencia tipo app nativa
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);

        // Evita que los enlaces abran el navegador externo
        webView.setWebViewClient(new WebViewClient());
        // Necesario para que alert() y confirm() funcionen en JS
        webView.setWebChromeClient(new WebChromeClient());

        // Carga el HTML desde la carpeta assets/
        webView.loadUrl("file:///android_asset/index.html");
    }

    // Maneja el botón "atrás" del dispositivo navegando en el historial del WebView
    @Override
    public void onBackPressed() {
        if (webView.canGoBack()) {
            webView.goBack();
        } else {
            super.onBackPressed();
        }
    }
}
