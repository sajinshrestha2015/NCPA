//
//  BNHMatHelper.h
//  BinahAI
//
//  Created by Tal Lerman on 17/05/2023.
//

#import <Foundation/Foundation.h>
#import <BinahAI/BNHMatWrapper.h>


@class BNHPpgData;
@class BNHGyroscopeData;
@class BNHAccelerometerData;

NS_ASSUME_NONNULL_BEGIN

@interface BNHMatHelper : NSObject

+ (BNHMatWrapper *)getMatWrapperFromPpgDataValues:(NSArray<BNHPpgData *> *)ppgDataValues;
+ (BNHMatWrapper *)getMatWrapperFromGyroscopeDataValues:(NSArray<BNHGyroscopeData *> *)gyroscopeDataValues;
+ (BNHMatWrapper *)getMatWrapperFromAccelerometerDataValues:(NSArray<BNHAccelerometerData *> *)accelerometerDataValues;

@end

NS_ASSUME_NONNULL_END
