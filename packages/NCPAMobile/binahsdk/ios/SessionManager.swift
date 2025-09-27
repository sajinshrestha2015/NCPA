//
//  SessionManager.swift
//  binah-react-native-sdk
//
//  Created by Giora Vered on 11/04/2023.
//

import Foundation
import Combine
import React


class SessionManager:
    ImageDataSource,
    ImageListener,
    VitalSignsListener,
    SessionInfoListener,
    PPGDeviceInfoListener {
    
    static let shared = SessionManager()
    
    var eventEmitter: RCTEventEmitter?
    private var session: Session?
    private var ppgDeviceId: String?
    private var ppgScanners = [String: PPGDeviceScanner]()
    
    let images = PassthroughSubject<ImageData, Never>()
    
    private init() {}
    
    func createSession(
        licenseKey: String,
        productId: String? = nil,
        measurementMode: Int?,
        deviceOrientation: Int? = nil,
        subjectSex: Int? = nil,
        subjectAge: Double? = nil,
        subjectWeight: Double? = nil,
        detectionAlwaysOn: Bool? = false,
        imageFormatMode: Int? = nil,
        strictMeasurementGuidance: Bool? = nil,
        options: [String: Any]? = nil
    
    ) throws {
        let mode = resolveMeasurementMode(measurementMode: measurementMode)
        let sessionBuilder: SessionBuilder
        if (mode == MeasurementMode.face) {
            var builder = FaceSessionBuilder()
            if let subjectDemographic = resolveSubjectDemographic(sex: subjectSex, age: subjectAge, weight: subjectWeight) {
                builder = builder.withSubjectDemographic(subjectDemographic)
            }
            
            if let orientation = resolveDeviceOrientation(deviceOrientation: deviceOrientation) {
                builder = builder.withDeviceOrientation(orientation)
            }

            if let imageFormat = resolveImageFormat(imageFormatMode: imageFormatMode) {
                builder = builder.withImageFormatMode(imageFormat)
            }

            if let strictMeasurementGuidance = strictMeasurementGuidance {
                builder = builder.withStrictMeasurementGuidance(strictMeasurementGuidance)
            }

            if let detectionAlwaysOn = detectionAlwaysOn {
                builder = builder.withDetectionAlwaysOn(detectionAlwaysOn)
            }
            
            sessionBuilder = builder
        } else {
            sessionBuilder = FingerSessionBuilder()
        }

        session = try sessionBuilder
            .withImageListener(self)
            .withVitalSignsListener(self)
            .withSessionInfoListener(self)
            .withOptions(options: options ?? [:])
            .build(licenseDetails: LicenseDetails(licenseKey: licenseKey, productId: productId))
    }
    
    func createPPGDeviceSession(
        licenseKey: String,
        productId: String? = nil,
        deviceId: String,
        deviceType: Int,
        subjectSex: Int? = nil,
        subjectAge: Double? = nil,
        subjectWeight: Double? = nil,
        options: [String: Any]? = nil
    ) throws {
        if (resolveDeviceType(deviceType: deviceType) != PPGDeviceType.polar) {
                throw NSError(domain: AlertDomains.initialization, code: AlertCodes.ppgDeviceUnsupportedDeviceModelError)
        }
        
        var sessionBuilder = PolarSessionBuilder(polarDeviceID: deviceId)
        if let subjectDemographic = resolveSubjectDemographic(sex: subjectSex, age: subjectAge, weight: subjectWeight) {
            sessionBuilder = sessionBuilder.withSubjectDemographic(subjectDemographic)
        }

        session = try sessionBuilder
            .withVitalSignsListener(self)
            .withSessionInfoListener(self)
            .withPPGDeviceInfoListener(self)
            .withOptions(options: options ?? [:])
            .build(licenseDetails: LicenseDetails(licenseKey: licenseKey, productId: productId))
        ppgDeviceId = deviceId
    }
    
    func startPPGDevicesScan(scannerId: String, deviceType: Int, timeout: Int?) throws {
        if (resolveDeviceType(deviceType: deviceType) != PPGDeviceType.polar) {
            return
        }
        
        let ppgScanListener = PPGDeviceScannerListenerImpl(eventEmitter: eventEmitter, scannerId: scannerId)
        let scanner = try PPGDeviceScannerFactory.create(ppgDeviceType: PPGDeviceType.polar, listener: ppgScanListener)
        ppgScanners[scannerId] = scanner
        if let timeout = timeout {
            try scanner.start(timeout: UInt(timeout))
        } else {
            try scanner.start()
        }
    }
    
    func stopPPGDevicesScan(scannerId: String) {
        ppgScanners[scannerId]?.stop()
    }
    
    func startSession(duration: Int?) throws {
        try session?.start(measurementDuration: UInt64(duration ?? 0))
    }

    func stopSession() throws {
        try session?.stop()
    }

    func terminateSession() {
        session?.terminate()
    }

    func getSessionState() -> SessionState? {
        return session?.state
    }

    func onImage(imageData: ImageData) {
        images.send(imageData)
        eventEmitter?.sendEvent(withName: NativeBridgeEvents.imageInfo, body: imageData.toMap())
    }
    
    func onVitalSign(vitalSign: VitalSign) {
        if let map = vitalSign.toMap() {
            eventEmitter?.sendEvent(withName: NativeBridgeEvents.sessionVitalSign, body: map)
        }
    }
    
    func onFinalResults(results: VitalSignsResults) {
        let finalResults = results.getResults().compactMap { result in
            result.toMap()
        }
        
        eventEmitter?.sendEvent(withName: NativeBridgeEvents.sessionFinalResults, body: finalResults)
    }
    
    func onSessionStateChange(sessionState: SessionState) {
        eventEmitter?.sendEvent(withName: NativeBridgeEvents.sessionStateChange, body: sessionState.rawValue)
    }
    
    func onWarning(warningData: WarningData) {
        eventEmitter?.sendEvent(withName: NativeBridgeEvents.sessionWarning, body: warningData.toMap())
    }
    
    func onError(errorData: ErrorData) {
        eventEmitter?.sendEvent(withName: NativeBridgeEvents.sessionError, body: errorData.toMap())
    }
    
    func onLicenseInfo(licenseInfo: LicenseInfo) {
        eventEmitter?.sendEvent(withName: NativeBridgeEvents.licenseInfo, body: licenseInfo.toMap())
    }
    
    func onEnabledVitalSigns(enabledVitalSigns: SessionEnabledVitalSigns) {
        eventEmitter?.sendEvent(withName: NativeBridgeEvents.enabledVitalSigns, body: enabledVitalSigns.toMap())
    }
    
    func onPPGDeviceBatteryLevel(_ batteryLevel: UInt) {
        if let deviceId = ppgDeviceId {
            eventEmitter?.sendEvent(withName: NativeBridgeEvents.ppgDeviceBatteryLevel, body: [
                "deviceId": deviceId,
                "batteryLevel": batteryLevel
            ] as [String : Any])
        }
    }
    
    func onPPGDeviceInfo(_ info: BinahAI.PPGDeviceInfo) {
        eventEmitter?.sendEvent(withName: NativeBridgeEvents.ppgDeviceInfo, body: info.toMap())
    }
    
    //MARK: Private
    private func resolveMeasurementMode(measurementMode: Int?) -> MeasurementMode {
        if (measurementMode == MeasurementMode.finger.rawValue) {
            return MeasurementMode.finger
        }

        return MeasurementMode.face
    }

    private func resolveDeviceOrientation(deviceOrientation: Int?) -> DeviceOrientation? {
        guard let orientation = deviceOrientation, let orientationEnum = DeviceOrientation.init(rawValue: orientation) else {
            return nil
        }
        
        return orientationEnum
    }

    private func resolveSubjectDemographic(sex: Int?, age: Double?, weight: Double?) -> SubjectDemographic? {
        if (sex == nil && age == nil && weight == nil) {
            return nil
        }
        
        var sdkAge: NSNumber?
        if let age = age {
            sdkAge = NSNumber.init(value: age)
        }
        
        var sdkWeight: NSNumber?
        if let weight = weight {
            sdkWeight = NSNumber.init(value: weight)
        }
        
        return SubjectDemographic(
            sex: Sex.init(rawValue: sex ?? 0) ?? Sex.unspecified,
            age: sdkAge,
            weight: sdkWeight)
    }

    private func resolveImageFormat(imageFormatMode: Int?) -> ImageFormatMode? {
        guard let imageFormat = imageFormatMode,
              let imageFormatEnum = ImageFormatMode.init(rawValue: imageFormat) else {
            return nil
        }

        return imageFormatEnum
    }
    
    private func resolveDeviceType(deviceType: Int) -> PPGDeviceType? {
        return PPGDeviceType.init(rawValue: deviceType)
    }
}

extension SessionManager {
    
    class PPGDeviceScannerListenerImpl: PPGDeviceScannerListener {
        let eventEmitter: RCTEventEmitter?
        let scannerId: String
        
        init(eventEmitter: RCTEventEmitter?, scannerId: String) {
            self.eventEmitter = eventEmitter
            self.scannerId = scannerId
        }
        
        func onPPGDeviceDiscovered(ppgDevice: PPGDevice) {
            eventEmitter?.sendEvent(withName: NativeBridgeEvents.ppgDeviceDiscovered, body: [
                "scannerId": scannerId,
                "device": ppgDevice.toMap()
            ] as [String: Any])
        }
        
        func onPPGDeviceScanFinished() {
            eventEmitter?.sendEvent(withName: NativeBridgeEvents.ppgDeviceScanFinished, body: [
                "scannerId": scannerId
            ] as [String: Any])
        }
        
        
        
    }
}
