//
//  ImageDataSource.swift
//  binah-react-native-sdk
//
//  Created by Giora Vered on 11/04/2023.
//

import Foundation
import Combine

protocol ImageDataSource {
    
    var images: PassthroughSubject<ImageData, Never> { get }
}
