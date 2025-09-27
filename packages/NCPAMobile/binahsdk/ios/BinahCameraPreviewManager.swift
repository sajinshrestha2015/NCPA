//
//  BinahPreviewManager.swift
//  binah-react-native-sdk
//
//  Created by Giora Vered on 11/04/2023.
//

import Foundation

@objc (BinahCameraPreviewManager)
class BinahCameraPreviewManager: RCTViewManager {
    
    private static var cameraPreview: BinahCameraPreview?
    
    public static var imageDataSource: ImageDataSource? {
        didSet {
            cameraPreview?.setDataSource(imageDataSource: imageDataSource)
        }
    }
    
    override static func requiresMainQueueSetup() -> Bool {
        return true
    }

    override func view() -> UIView! {
        let preview = BinahCameraPreview()
        preview.setDataSource(imageDataSource: BinahCameraPreviewManager.imageDataSource)
        BinahCameraPreviewManager.cameraPreview = preview
        return preview
    }
 
}
