package ai.binah.react_native_sdk

import ai.binah.sdk.api.SessionEnabledVitalSigns
import ai.binah.sdk.api.alerts.AlertData
import ai.binah.sdk.api.images.ImageData
import ai.binah.sdk.api.license.LicenseInfo
import ai.binah.sdk.api.ppg_device_scanner.PPGDevice
import ai.binah.sdk.api.ppg_device_scanner.PPGDeviceInfo
import ai.binah.sdk.api.vital_signs.VitalSign
import ai.binah.sdk.api.vital_signs.VitalSignConfidence
import ai.binah.sdk.api.vital_signs.vitals.VitalSignBloodPressure
import ai.binah.sdk.api.vital_signs.vitals.VitalSignMeanRRI
import ai.binah.sdk.api.vital_signs.vitals.VitalSignPNSZone
import ai.binah.sdk.api.vital_signs.vitals.VitalSignPRQ
import ai.binah.sdk.api.vital_signs.vitals.VitalSignPulseRate
import ai.binah.sdk.api.vital_signs.vitals.VitalSignRRI
import ai.binah.sdk.api.vital_signs.vitals.VitalSignRespirationRate
import ai.binah.sdk.api.vital_signs.vitals.VitalSignSDNN
import ai.binah.sdk.api.vital_signs.vitals.VitalSignSNSZone
import ai.binah.sdk.api.vital_signs.vitals.VitalSignStressLevel
import ai.binah.sdk.api.vital_signs.vitals.VitalSignWellnessLevel
import android.graphics.Bitmap
import android.graphics.Rect
import android.view.TextureView
import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.ReadableMap

fun TextureView.drawBitmap(bitmap: Bitmap) {
    lockCanvas()?.apply {
        drawBitmap(
            bitmap,
            null,
            Rect(0, 0, width, bottom - top),
            null
        )
        unlockCanvasAndPost(this)
    }
}

fun Rect.toMap(): ReadableMap {
    return Arguments.createMap().apply {
        putInt("left", left)
        putInt("top", top)
        putInt("width", width())
        putInt("height", height())
    }
}

fun ImageData.toMap(): ReadableMap {
    return Arguments.createMap().apply {
        putInt("width", image.width)
        putInt("height", image.height)
        putMap("roi", roi?.toMap())
        putInt("validity", imageValidity)
    }
}

fun AlertData.toMap(): ReadableMap {
    return Arguments.createMap().apply {
        putString("domain", domain)
        putInt("code", code)
    }
}

fun LicenseInfo.toMap(): ReadableMap {
    return Arguments.createMap().apply {
        putString("activation_id", licenseActivationInfo.activationID)
        licenseOfflineMeasurements?.let { offlineMeasurements ->
            putInt("offline_measurements_total", offlineMeasurements.totalMeasurements.toInt())
            putInt("offline_measurements_remaining", offlineMeasurements.remainingMeasurements.toInt())
            putInt("offline_measurements_end_timestamp", offlineMeasurements.measurementEndTimestamp.toInt())
        }
    }
}

fun SessionEnabledVitalSigns.toMap(): ReadableMap {
    return Arguments.createMap().apply {
        putInt("device_enabled", deviceEnabledVitalSigns.enabledVitalsSigns.toInt())
        putInt("measurement_mode_enabled", measurementModeEnabledVitalSigns.enabledVitalsSigns.toInt())
        putInt("license_enabled", licenseEnabledVitalSigns.enabledVitalsSigns.toInt())
    }
}

fun VitalSign.toMap(): ReadableMap? {
    var confidence: VitalSignConfidence? = null
    val resolvedValue = when (this) {
        is VitalSignPulseRate -> {
            confidence = this.confidence
            value
        }
        is VitalSignRespirationRate -> {
            confidence = this.confidence
            value
        }
        is VitalSignPRQ -> {
            confidence = this.confidence
            value
        }
        is VitalSignMeanRRI -> {
            confidence = this.confidence
            value
        }
        is VitalSignSDNN -> {
            confidence = this.confidence
            value
        }
        is VitalSignRRI -> {
            confidence = this.confidence
            if (value.isEmpty()) null else value.map { rriValue ->
                Arguments.createMap().apply {
                    putInt("interval", rriValue.interval)
                    putDouble("timestamp", rriValue.timestamp)
                }
            }.toReadableArray()
        }
        is VitalSignStressLevel -> value.ordinal
        is VitalSignPNSZone -> value.ordinal
        is VitalSignSNSZone -> value.ordinal
        is VitalSignWellnessLevel -> value.ordinal
        is VitalSignBloodPressure -> Arguments.createMap().apply {
            putInt("systolic", value.systolic)
            putInt("diastolic", value.diastolic)
        }

        else -> value
    }

    return resolvedValue?.let {
        Arguments.createMap().apply {
            putInt("type", type)
            put("value", resolvedValue)
            confidence?.let {
                put("confidence", Arguments.createMap().apply {
                    putInt("level", confidence.level.ordinal)
                })
            }
        }
    }
}

fun PPGDevice.toMap(): ReadableMap {
    return Arguments.createMap().apply {
        put("deviceId", deviceID)
        put("deviceType", type.ordinal)
    }
}

fun PPGDeviceInfo.toMap(): ReadableMap {
    return Arguments.createMap().apply {
        put("deviceType", type.ordinal)
        put("deviceId", deviceID)
        put("version", version)
    }
}
