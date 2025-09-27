

@objc(BinahReactNativeSDK)
class BinahReactNativeSDK: NSObject {

    override init() {
        super.init()
        SessionManager.shared.eventEmitter = BinahEventEmitter.shared
        BinahCameraPreviewManager.imageDataSource = SessionManager.shared
        NotificationCenter.default.addObserver(self,
                                               selector: #selector(handleReloadNotification),
                                               name: NSNotification.Name(rawValue: "RCTBridgeWillReloadNotification"),
                                               object: nil)
    }
    
    @objc func handleReloadNotification() {
        SessionManager.shared.eventEmitter = nil
        SessionManager.shared.terminateSession()
    }

    deinit {
        NotificationCenter.default.removeObserver(self)
    }
    
    @objc(createSession:withResolver:withRejecter:)
    func createSession(sessionConfiguration: [String: Any], resolve: RCTPromiseResolveBlock, reject: RCTPromiseRejectBlock) -> Void {
        
        do {
            try SessionManager.shared.createSession(
                licenseKey: (sessionConfiguration["licenseKey"] as! String),
                productId: sessionConfiguration["productId"] as? String,
                measurementMode: sessionConfiguration["measurementMode"] as? Int,
                deviceOrientation: sessionConfiguration["deviceOrientation"] as? Int,
                subjectSex: sessionConfiguration["subjectSex"] as? Int,
                subjectAge: sessionConfiguration["subjectAge"] as? Double,
                subjectWeight: sessionConfiguration["subjectWeight"] as? Double,
                detectionAlwaysOn: sessionConfiguration["detectionAlwaysOn"] as? Bool,
                imageFormatMode: sessionConfiguration["imageFormatMode"] as? Int,
                strictMeasurementGuidance: sessionConfiguration["strictMeasurementGuidance"] as? Bool,
                options: sessionConfiguration["options"] as? [String: Any]
            )
            resolve(nil)
        } catch {
            reject(
                (error as NSError).code.description,
                AlertDomains.toReactCase(domain: (error as NSError).domain.description),
                error)
        }
    }
    
    @objc(createPPGDeviceSession:withResolver:withRejecter:)
    func createPPGDeviceSession(sessionConfiguration: [String: Any], resolve: RCTPromiseResolveBlock, reject: RCTPromiseRejectBlock) -> Void {

        do {
            try SessionManager.shared.createPPGDeviceSession(
                licenseKey: (sessionConfiguration["licenseKey"] as? String)!,
                productId: sessionConfiguration["productId"] as? String,
                deviceId: sessionConfiguration["deviceId"] as! String,
                deviceType: sessionConfiguration["deviceType"] as! Int,
                subjectSex: sessionConfiguration["subjectSex"] as? Int,
                subjectAge: sessionConfiguration["subjectAge"] as? Double,
                subjectWeight: sessionConfiguration["subjectWeight"] as? Double,
                options: sessionConfiguration["options"] as? [String: Any]
            )
            resolve(nil)
        } catch {
            reject(
                (error as NSError).code.description,
                AlertDomains.toReactCase(domain: (error as NSError).domain.description),
                error)
        }
    }

    @objc(startPPGDevicesScan:deviceType:timeout:withResolver:withRejecter:)
    func startPPGDevicesScan(scannerId: String, deviceType: NSNumber, timeout: NSNumber, resolve: RCTPromiseResolveBlock, reject: RCTPromiseRejectBlock) -> Void {
        do {
            try SessionManager.shared.startPPGDevicesScan(scannerId: scannerId, deviceType: deviceType.intValue, timeout: timeout.intValue == 0 ? nil : timeout.intValue)
            resolve(nil)
        } catch {
            reject(
                (error as NSError).code.description,
                AlertDomains.toReactCase(domain: (error as NSError).domain.description),
                error)
        }
    }

    @objc(stopPPGDevicesScan:withResolver:withRejecter:)
    func stopPPGDevicesScan(scannerId: String, resolve: RCTPromiseResolveBlock, reject: RCTPromiseRejectBlock) -> Void {
        SessionManager.shared.stopPPGDevicesScan(scannerId: scannerId)
        resolve(nil)
    }
    
    @objc(start:withResolver:withRejecter:)
    func start(measurementDuration: NSNumber, resolve: RCTPromiseResolveBlock, reject: RCTPromiseRejectBlock) -> Void {
        do {
            try SessionManager.shared.startSession(duration: measurementDuration.intValue)
            resolve(nil)
        } catch {
            reject(
                (error as NSError).code.description,
                AlertDomains.toReactCase(domain: (error as NSError).domain.description),
                error)
        }
    }
    
    @objc(stop:withRejecter:)
    func stop(resolve: RCTPromiseResolveBlock, reject: RCTPromiseRejectBlock) -> Void {
        do {
            try SessionManager.shared.stopSession()
            resolve(nil)
        } catch {
            reject(
                (error as NSError).code.description,
                AlertDomains.toReactCase(domain: (error as NSError).domain.description),
                error)
        }
    }
    
    @objc(terminate)
    func terminate() -> Void {
        SessionManager.shared.terminateSession()
    }
    
    @objc(getSessionState:withRejecter:)
    func getSessionState(resolve: RCTPromiseResolveBlock, reject: RCTPromiseRejectBlock) -> Void {
        resolve(SessionManager.shared.getSessionState()?.rawValue)
    }
}

