import qiankun from './qiankun'
import { fileHash, fileUpload } from '@/utils/file'
export const useListenMsg = () => {
	qiankun.on('all', 'fileHash', fileHash)
	qiankun.on('all', 'fileUpload', fileUpload)
}
