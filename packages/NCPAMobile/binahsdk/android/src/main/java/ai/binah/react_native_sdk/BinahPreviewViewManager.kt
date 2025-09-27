package ai.binah.react_native_sdk

import com.facebook.react.uimanager.SimpleViewManager
import com.facebook.react.uimanager.ThemedReactContext

object BinahPreviewViewManager: SimpleViewManager<BinahCameraPreview>() {

    private const val NAME = "BinahCameraPreview"
    private var cameraPreview: BinahCameraPreview? = null
    private var imageDataSource: ImageDataSource? = null

    override fun getName(): String {
        return NAME
    }

    override fun createViewInstance(context: ThemedReactContext): BinahCameraPreview {
        return BinahCameraPreview(context).also {
            cameraPreview = it
            cameraPreview?.setDataSource(imageDataSource ?: return@also)
        }
    }

    fun setDataSource(imageDataSource: ImageDataSource) {
        this.imageDataSource = imageDataSource
        cameraPreview?.setDataSource(imageDataSource)
    }
}
