#import <React/RCTBridgeModule.h>

@interface RCT_EXTERN_MODULE(BinahReactNativeSDK, NSObject)


RCT_EXTERN_METHOD(createSession:
                  (NSDictionary*)sessionConfigurations
                  withResolver:(RCTPromiseResolveBlock)resolve
                  withRejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(createPPGDeviceSession:
                  (NSDictionary*)sessionConfigurations
                  withResolver:(RCTPromiseResolveBlock)resolve
                  withRejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(startPPGDevicesScan:
                  (nonnull NSString *)scannerId
                  deviceType:(nonnull NSNumber *)deviceType
                  timeout:(nonnull NSNumber *)timeout
                  withResolver:(RCTPromiseResolveBlock)resolve
                  withRejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(stopPPGDevicesScan:
                  (nonnull NSString *)scannerId
                  withResolver:(RCTPromiseResolveBlock)resolve
                  withRejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(start:
                  (nonnull NSNumber *)duartion
                  withResolver:(RCTPromiseResolveBlock)resolve
                  withRejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(stop:
                  (RCTPromiseResolveBlock)resolve
                  withRejecter:(RCTPromiseRejectBlock)reject)

RCT_EXTERN_METHOD(terminate)

RCT_EXTERN_METHOD(getSessionState:
                  (RCTPromiseResolveBlock)resolve
                  withRejecter:(RCTPromiseRejectBlock)reject)

+ (BOOL)requiresMainQueueSetup
{
  return NO;
}

@end
