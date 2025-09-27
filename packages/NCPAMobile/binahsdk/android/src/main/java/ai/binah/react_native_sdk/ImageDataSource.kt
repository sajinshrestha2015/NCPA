package ai.binah.react_native_sdk

import ai.binah.sdk.api.images.ImageData
import kotlinx.coroutines.flow.Flow

interface ImageDataSource {
    val images: Flow<ImageData>
}
