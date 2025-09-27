package com.metlife.apac.ncpamobile;
import android.app.AlertDialog;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Context;
import android.content.pm.PackageInfo;
import android.content.pm.PackageManager;
import android.content.pm.Signature;
import android.os.Bundle;
import android.util.Base64;
import android.util.Log;
import android.view.ViewGroup;
import android.widget.Button;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;

import com.facebook.react.ReactActivity;
import com.facebook.react.ReactActivityDelegate;
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint;
import com.facebook.react.defaults.DefaultReactActivityDelegate;
import com.microsoft.windowsazure.messaging.notificationhubs.NotificationHub;
import com.metlife.apac.ncpamobile.CustomNotificationListener;

import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

public class MainActivity extends ReactActivity {

  /**
   * Returns the name of the main component registered from JavaScript. This is used to schedule
   * rendering of the component.
   */
  @Override
  protected String getMainComponentName() {
    return "NCPAMobile";
  }

  @Override
  protected void onCreate(Bundle savedInstanceState) {

    super.onCreate(null);
    //setContentView(R.layout.activity_main);
//    NotificationHub.setListener(new CustomNotificationListener());
//    NotificationHub.start(this.getApplication(), "nth12821s1dv01", "Endpoint=sb://nth12821s1dv01.servicebus.windows.net/;SharedAccessKeyName=DefaultListenSharedAccessSignature;SharedAccessKey=ggkRog3cbvjPuQdUQbm6T98kpK1iZWRm4y/akYDPuoc=");

  }

  /* Returns the instance of the {@link ReactActivityDelegate}. Here we use a util class {@link
   * DefaultReactActivityDelegate} which allows you to easily enable Fabric and Concurrent React
   * (aka React 18) with two boolean flags.
   */
  @Override
  protected ReactActivityDelegate createReactActivityDelegate() {
    return new DefaultReactActivityDelegate(
        this,
        getMainComponentName(),
        // If you opted-in for the New Architecture, we enable the Fabric Renderer.
        DefaultNewArchitectureEntryPoint.getFabricEnabled());
  }

  public void printHashKeyAndShowDialog(Context pContext) {
    try {
        PackageInfo info = pContext.getPackageManager().getPackageInfo(pContext.getPackageName(), PackageManager.GET_SIGNATURES);
        for (Signature signature : info.signatures) {
            MessageDigest md = MessageDigest.getInstance("SHA");
            md.update(signature.toByteArray());
            String hashKey = new String(Base64.encode(md.digest(), Base64.NO_WRAP));
            Log.i("TAG", "printHashKey() Hash Key: " + hashKey);
            
            // Show the hash key in a dialog
            showHashKeyDialog(pContext, hashKey);
        }
    } catch (NoSuchAlgorithmException e) {
        Log.e("TAG", "printHashKey()", e);
    } catch (Exception e) {
        Log.e("TAG", "printHashKey()", e);
    }
}

private void showHashKeyDialog(Context context, String hashKey) {
    AlertDialog.Builder builder = new AlertDialog.Builder(context);

    // Create the container layout for the dialog
    LinearLayout layout = new LinearLayout(context);
    layout.setOrientation(LinearLayout.VERTICAL);
    layout.setPadding(32, 32, 32, 32);

    // Create a TextView to display the hash key
    TextView hashKeyTextView = new TextView(context);
    hashKeyTextView.setText(hashKey);
    hashKeyTextView.setTextSize(16);
    hashKeyTextView.setPadding(16, 16, 16, 16);
    layout.addView(hashKeyTextView);

    // Create a Button to copy the hash key to the clipboard
    Button copyButton = new Button(context);
    copyButton.setText("Copy to Clipboard");
    copyButton.setOnClickListener(v -> {
        ClipboardManager clipboard = (ClipboardManager) context.getSystemService(Context.CLIPBOARD_SERVICE);
        ClipData clip = ClipData.newPlainText("Hash Key", hashKey);
        clipboard.setPrimaryClip(clip);
        Toast.makeText(context, "Hash Key copied to clipboard", Toast.LENGTH_SHORT).show();
    });
    layout.addView(copyButton);

    // Set the custom layout in the dialog
    builder.setView(layout);

    // Create and show the dialog
    AlertDialog dialog = builder.create();
    dialog.show();
}

private LinearLayout createMainLayout() {
    LinearLayout mainLayout = new LinearLayout(this);
    mainLayout.setOrientation(LinearLayout.VERTICAL);
    mainLayout.setLayoutParams(new ViewGroup.LayoutParams(
            ViewGroup.LayoutParams.MATCH_PARENT,
            ViewGroup.LayoutParams.MATCH_PARENT));

    TextView infoTextView = new TextView(this);
    infoTextView.setText("Welcome to the Key Hash Generator");
    infoTextView.setTextSize(20);
    infoTextView.setPadding(32, 32, 32, 32);
    mainLayout.addView(infoTextView);

    return mainLayout;
}
}
