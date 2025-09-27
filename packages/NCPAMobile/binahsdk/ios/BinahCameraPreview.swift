//
//  BinahCameraPreview.swift
//  binah-react-native-sdk
//
//  Created by Giora Vered on 11/04/2023.
//

import Foundation
import Combine

class BinahCameraPreview: UIImageView {
    
    private var imageDataSource: ImageDataSource?
    private var cancellable: AnyCancellable? = nil
    private var lastUIImageSize: CGSize?
    
    func setDataSource(imageDataSource: ImageDataSource?) {
        self.imageDataSource = imageDataSource
        cancellable = self.imageDataSource?.images
            .receive(on: DispatchQueue.main)
            .sink { imageData in
                let uiImage = imageData.image
                if (self.lastUIImageSize != uiImage.size) {
                    self.lastUIImageSize = uiImage.size
                    self.image = nil
                }

                self.image = uiImage
            }
            
    }
}
