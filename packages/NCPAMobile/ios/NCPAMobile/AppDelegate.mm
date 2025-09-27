#import "AppDelegate.h"
// #import "ACPAnalytics.h"
// #import "ACPCore.h"
// #import "ACPIdentity.h"
// #import "ACPLifecycle.h"
// #import "ACPSignal.h"
#import "RNCConfig.h"
#import <React/RCTBundleURLProvider.h>
#import <UserNotifications/UserNotifications.h>
#import <RNCPushNotificationIOS.h>
#import <React/RCTLinkingManager.h>

//Facebook SDK
#import <FBSDKCoreKit/FBSDKCoreKit.h> 
#import <React/RCTLinkingManager.h> 
#import <FBAEMKit/FBAEMKit-Swift.h>



@implementation AppDelegate



// Required to register for notifications
- (void)application:(UIApplication *)application didRegisterUserNotificationSettings:(UIUserNotificationSettings *)notificationSettings
{
 [RNCPushNotificationIOS didRegisterUserNotificationSettings:notificationSettings];
}

// Required for the register event.
- (void)application:(UIApplication *)application didRegisterForRemoteNotificationsWithDeviceToken:(NSData *)deviceToken
{
 [RNCPushNotificationIOS didRegisterForRemoteNotificationsWithDeviceToken:deviceToken];
}

// Required for the notification event. You must call the completion handler after handling the remote notification.
- (void)application:(UIApplication *)application didReceiveRemoteNotification:(NSDictionary *)userInfo
fetchCompletionHandler:(void (^)(UIBackgroundFetchResult))completionHandler
{
  [RNCPushNotificationIOS didReceiveRemoteNotification:userInfo fetchCompletionHandler:completionHandler];
}

// Required for the registrationError event.
- (void)application:(UIApplication *)application didFailToRegisterForRemoteNotificationsWithError:(NSError *)error
{
 [RNCPushNotificationIOS didFailToRegisterForRemoteNotificationsWithError:error];
}

// IOS 10+ Required for localNotification event
- (void)userNotificationCenter:(UNUserNotificationCenter *)center
didReceiveNotificationResponse:(UNNotificationResponse *)response
         withCompletionHandler:(void (^)(void))completionHandler
{
  [RNCPushNotificationIOS didReceiveNotificationResponse:response];
  // completionHandler();
}

// IOS 4-10 Required for the localNotification event.
- (void)application:(UIApplication *)application didReceiveLocalNotification:(UILocalNotification *)notification
{
 [RNCPushNotificationIOS didReceiveLocalNotification:notification];
}

//Called when a notification is delivered to a foreground app.
-(void)userNotificationCenter:(UNUserNotificationCenter *)center willPresentNotification:(UNNotification *)notification withCompletionHandler:(void (^)(UNNotificationPresentationOptions options))completionHandler
{   
  completionHandler(UNNotificationPresentationOptionSound | UNNotificationPresentationOptionAlert | UNNotificationPresentationOptionBadge);
  // completionHandler(UNAuthorizationOptionSound | UNAuthorizationOptionAlert | UNAuthorizationOptionBadge);
}

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
  self.moduleName = @"NCPAMobile";
  // You can add your custom initial props in the dictionary below.
  // They will be passed down to the ViewController used by React Native.


  NSString* ENVIRONMENT_FILE_ID = @"6279662c4fd9/2bd793fdd1d6/launch-055e2681b0b4-development";
  [AEPMobileCore setLogLevel: AEPLogLevelDebug];
  // NSString *adobeUrl = [RNCConfig envFor:@"ADOBE_ANALYTICS_URL"];
  // [ACPCore setLogLevel:ACPMobileLogLevelDebug];
  //    [ACPCore configureWithAppId: adobeUrl];
  //    [ACPIdentity registerExtension];
  //    [ACPLifecycle registerExtension];
  //    [ACPSignal registerExtension];
  // [ACPAnalytics registerExtension];
     const UIApplicationState appState = application.applicationState;

  [AEPMobileCore registerExtensions: @[
      AEPMobileLifecycle.class,
      AEPMobileSignal.class,
      AEPMobileEdge.class,
      AEPMobileEdgeIdentity.class,
      AEPMobileEdgeConsent.class,
      AEPMobileEdgeBridge.class
  ] completion:^{
    [AEPMobileCore configureWithAppId: ENVIRONMENT_FILE_ID];
    if (appState != UIApplicationStateBackground) {
       [AEPMobileCore lifecycleStart:nil];
    }
  }];

    //  [ACPCore start:^{
    //    // only start lifecycle if the application is not in the background
    //    if (appState != UIApplicationStateBackground) {
    //      [ACPCore lifecycleStart:nil];
    //    }
    //  }];

  // Define UNUserNotificationCenter
  UNUserNotificationCenter *center = [UNUserNotificationCenter currentNotificationCenter];
  
  center.delegate = self;
  [FBSDKApplicationDelegate.sharedInstance initializeSDK];
  return [super application:application didFinishLaunchingWithOptions:launchOptions];
 
}

- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"index"];
#else
  return [[NSBundle mainBundle] URLForResource:@"main" withExtension:@"jsbundle"];
#endif
}

- (BOOL)application:(UIApplication *)app
            openURL:(NSURL *)url
            options:(NSDictionary<UIApplicationOpenURLOptionsKey,id> *)options {
  // apply codes below to `application:openURL:options:`
  // in `AppDelegate.m` or `SceneDelegate.m`
  [FBAEMReporter configureWithNetworker:nil appID:@"2448710048657841" reporter:nil]; // Replace {app-id} with your Facebook App id
  [FBAEMReporter enable];
  
  [FBAEMReporter handle:url];
  //Facebook SDK
  if ([[FBSDKApplicationDelegate sharedInstance] application:app openURL:url options:options]) {
    return YES;
  }

  if ([RCTLinkingManager application:app openURL:url options:options]) {
    return YES;
  }

  return NO;

  // Deeplinking
  // return [RCTLinkingManager application:app openURL:url options:options];
}

- (BOOL)application:(UIApplication *)application 
continueUserActivity:(nonnull NSUserActivity *)userActivity 
 restorationHandler:(nonnull void (^)(NSArray<id<UIUserActivityRestoring>> * _Nullable))restorationHandler {
  return [RCTLinkingManager application:application
                continueUserActivity:userActivity
                  restorationHandler:restorationHandler];
}

@end

