package ai.binah.react_native_sdk

import com.facebook.react.bridge.Arguments
import com.facebook.react.bridge.ReadableArray
import com.facebook.react.bridge.ReadableMap
import com.facebook.react.bridge.WritableArray
import com.facebook.react.bridge.WritableMap


fun ReadableMap.optString(key: String): String? {
	if (hasKey(key)) {
		return getString(key)
	}

	return null
}

fun ReadableMap.optInt(key: String): Int? {
	if (hasKey(key)) {
		return getInt(key)
	}

	return null
}

fun ReadableMap.optDouble(key: String): Double? {
	if (hasKey(key)) {
		return getDouble(key)
	}

	return null
}

fun ReadableMap.optBoolean(key: String): Boolean {
	if (hasKey(key)) {
		return getBoolean(key)
	}

	return false
}

fun WritableMap.put(key: String, value: Any) {
	when (value) {
		is String -> putString(key, value)
		is Int -> putInt(key, value)
		is Double -> putDouble(key, value)
		is Boolean -> putBoolean(key, value)
		is ReadableMap -> putMap(key, value)
		is ReadableArray -> putArray(key, value)
	}
}

fun WritableArray.push(value: Any) {
	when (value) {
		is String -> pushString(value)
		is Int -> pushInt(value)
		is Double -> pushDouble(value)
		is Boolean -> pushBoolean(value)
		is ReadableMap -> pushMap(value)
		is ReadableArray -> pushArray(value)
	}
}

fun List<Any>.toReadableArray(): ReadableArray {
	return Arguments.createArray().apply {
		forEach { value ->
			push(value)
		}
	}
}