package com.metlife.apac.ncpamobile;

import android.app.Application;
import android.content.Context;
import android.os.Bundle;
import android.util.Log;
import android.app.Activity;

// import com.adobe.marketing.mobile.AdobeCallback;
// import com.adobe.marketing.mobile.Analytics;
// import com.adobe.marketing.mobile.Assurance;
// import com.adobe.marketing.mobile.Identity;
// import com.adobe.marketing.mobile.InvalidInitException;
// import com.adobe.marketing.mobile.Lifecycle;
// import com.adobe.marketing.mobile.LoggingMode;
// import com.adobe.marketing.mobile.MobileCore;
// import com.adobe.marketing.mobile.Signal;
// import com.adobe.marketing.mobile.UserProfile;
// import com.adobe.marketing.mobile.WrapperType;

import com.adobe.marketing.mobile.AdobeCallback;
import com.adobe.marketing.mobile.Extension;
import com.adobe.marketing.mobile.LoggingMode;
import com.adobe.marketing.mobile.MobileCore;
import com.adobe.marketing.mobile.Lifecycle;
import com.adobe.marketing.mobile.Signal;
import com.adobe.marketing.mobile.Edge;
import com.adobe.marketing.mobile.WrapperType;
import com.adobe.marketing.mobile.edge.consent.Consent;
import com.adobe.marketing.mobile.edge.bridge.EdgeBridge;

import com.facebook.react.PackageList;
import com.facebook.react.ReactApplication;
import com.facebook.react.ReactInstanceManager;
import com.facebook.react.ReactNativeHost;
import com.facebook.react.ReactPackage;
import com.facebook.react.defaults.DefaultNewArchitectureEntryPoint;
import com.facebook.react.defaults.DefaultReactNativeHost;
import com.facebook.soloader.SoLoader;
import com.metlife.apac.ncpamobile.newarchitecture.MainApplicationReactNativeHost;

import java.lang.reflect.InvocationTargetException;
import java.util.Arrays;
import java.util.List;

public class MainApplication extends Application implements ReactApplication {

  private final ReactNativeHost mReactNativeHost =
      new DefaultReactNativeHost(this) {
        @Override
        public boolean getUseDeveloperSupport() {
          return BuildConfig.DEBUG;
        }

        @Override
        protected List<ReactPackage> getPackages() {
          @SuppressWarnings("UnnecessaryLocalVariable")
          List<ReactPackage> packages = new PackageList(this).getPackages();
          // Packages that cannot be autolinked yet can be added manually here, for example:
          // packages.add(new MyReactNativePackage());
          return packages;
        }

        @Override
        protected String getJSMainModuleName() {
          return "index";
        }

      @Override
        protected boolean isNewArchEnabled() {
          return BuildConfig.IS_NEW_ARCHITECTURE_ENABLED;
        }
 
        @Override
        protected Boolean isHermesEnabled() {
          return BuildConfig.IS_HERMES_ENABLED;
        }
      };

  @Override
  public ReactNativeHost getReactNativeHost() {
      return mReactNativeHost;
  }

  @Override
  public void onCreate() {
    super.onCreate();
    SoLoader.init(this, /* native exopackage */ false);

      MobileCore.setApplication(this);
      MobileCore.setLogLevel(LoggingMode.VERBOSE);
      MobileCore.setWrapperType(WrapperType.REACT_NATIVE);

      String adobeUrl = BuildConfig.ADOBE_ANALYTICS_URL;

      MobileCore.setApplication(this);
      MobileCore.setLogLevel(LoggingMode.DEBUG);
      MobileCore.configureWithAppID(adobeUrl);
      List<Class<? extends Extension>> extensions = Arrays.asList(
              Lifecycle.EXTENSION,
              Signal.EXTENSION,
              Edge.EXTENSION,
              com.adobe.marketing.mobile.edge.identity.Identity.EXTENSION,
              Consent.EXTENSION,
              EdgeBridge.EXTENSION);
      MobileCore.registerExtensions(extensions, o -> {
          Log.d("LOG_TAG", "AEP Mobile SDK is initialized");
          MobileCore.lifecycleStart(null);
          //enable this for Lifecycle. See Note for collecting Lifecycle metrics.
      });
        if (BuildConfig.IS_NEW_ARCHITECTURE_ENABLED) {
        // If you opted-in for the New Architecture, we load the native entry point for this app.
        DefaultNewArchitectureEntryPoint.load();
        
        if (BuildConfig.DEBUG) {
          ReactNativeFlipper.initializeFlipper(this, getReactNativeHost().getReactInstanceManager());
        }
        registerActivityLifecycleCallbacks(new ActivityLifecycleCallbacks() {
        @Override
        public void onActivityCreated(Activity activity, Bundle bundle) { /*no-op*/ }

        @Override
        public void onActivityStarted(Activity activity) { /*no-op*/ }

        @Override
        public void onActivityResumed(Activity activity) {
        MobileCore.setApplication(MainApplication.this);
        MobileCore.lifecycleStart(null);
        }

        @Override
        public void onActivityPaused(Activity activity) {
        MobileCore.lifecyclePause();
        }

        @Override
        public void onActivityStopped(Activity activity) { /*no-op*/ }

        @Override
        public void onActivitySaveInstanceState(Activity activity, Bundle bundle) { /*no-op*/ }

        @Override
        public void onActivityDestroyed(Activity activity) { /*no-op*/ }
        });
        }
  }
}