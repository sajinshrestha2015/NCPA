package ai.binah.react_native_sdk

import com.facebook.react.modules.core.DeviceEventManagerModule.RCTDeviceEventEmitter
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

class BinahEventEmitter(
    private val eventEmitter: RCTDeviceEventEmitter,
    private val mainScope: CoroutineScope = CoroutineScope(Dispatchers.Main)
) {

    fun sendEvent(name: String, payload: Any) {
        mainScope.launch {
            eventEmitter.emit(name, payload)
        }
    }
}
