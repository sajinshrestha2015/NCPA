//
//  BinahEventEmitter.swift
//  binah-react-native-sdk
//
//  Created by Giora Vered on 11/04/2023.
//

import Foundation
import React

@objc (BinahEventEmitter)
open class BinahEventEmitter: RCTEventEmitter {
    
    public static var shared: BinahEventEmitter?
    
    public override init() {
        super.init()
        BinahEventEmitter.shared = self
    }
    
    open override class func requiresMainQueueSetup() -> Bool {
        return true
    }
    
    open override func supportedEvents() -> [String]! {
        return NativeBridgeEvents.all()
    }
}
