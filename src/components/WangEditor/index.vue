<template>
  <div class="wang-editor">
    <div ref="editorElem" class="editor-container"></div>
  </div>
</template>

<script>
import E from 'wangeditor'

export default {
  name: 'WangEditor',
  props: {
    value: {
      type: String,
      default: ''
    },
    height: {
      type: [Number, String],
      default: 500
    },
    uploadImgServer: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      editor: null,
      html: this.value
    }
  },
  watch: {
    value(val) {
      if (val !== this.html && this.editor) {
        this.editor.txt.html(val)
      }
    }
  },
  mounted() {
    this.initEditor()
  },
  beforeDestroy() {
    this.destroyEditor()
  },
  methods: {
    initEditor() {
      const editorElem = this.$refs.editorElem
      if (!editorElem) return

      // 创建编辑器实例
      this.editor = new E(editorElem)

      // 配置编辑器
      this.editor.config.zIndex = 10
      this.editor.config.placeholder = '请输入内容...'

      // 配置图片上传
      if (this.uploadImgServer) {
        this.editor.config.uploadImgServer = this.uploadImgServer
        this.editor.config.uploadFileName = 'file'
        this.editor.config.uploadImgHeaders = {
          Authorization: localStorage.getItem('token') || ''
        }
        this.editor.config.uploadImgHooks = {
          customInsert: (insertImgFn, result) => {
            if (result.status === 200) {
              insertImgFn(result.data.path)
            } else {
              this.$message.error('上传图片失败: ' + result.message)
            }
          }
        }
      }

      // 创建编辑器
      this.editor.create()

      // 设置初始内容
      if (this.value) {
        this.editor.txt.html(this.value)
      }

      // 监听内容变化
      this.editor.config.onchange = (html) => {
        this.html = html
        this.$emit('input', html)
      }
    },
    destroyEditor() {
      if (this.editor) {
        this.editor.destroy()
        this.editor = null
      }
    }
  }
}
</script>

<style>
.wang-editor {
  border: 1px solid #ccc;
  z-index: 100;
}

.w-e-text-container {
  height: 600px !important;
}
</style>