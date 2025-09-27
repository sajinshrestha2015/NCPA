package ai.binah.react_native_sdk

import android.content.Context
import android.util.AttributeSet
import android.view.TextureView
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.launchIn
import kotlinx.coroutines.flow.onEach

class BinahCameraPreview: TextureView {

    private var imageDataSource: ImageDataSource? = null

    constructor(context: Context): super(context)
    constructor(context: Context, attributeSet: AttributeSet): super(context, attributeSet)
    constructor(context: Context, attributeSet: AttributeSet, defStyleAttr: Int): super(context, attributeSet, defStyleAttr)
    constructor(context: Context, attributeSet: AttributeSet, defStyleAttr: Int, defStyleRes: Int): super(context, attributeSet, defStyleAttr, defStyleRes)

    fun setDataSource(imageDataSource: ImageDataSource) {
        this.imageDataSource = imageDataSource
        this.imageDataSource?.images
            ?.onEach { imageData ->
                drawBitmap(imageData.image)
            }
            ?.launchIn(CoroutineScope(Dispatchers.Main))
    }
}
