// Keep the existing static host and all sibling pages intact.
import {cpSync} from 'node:fs'
cpSync('dist/index.html','../index.html')
cpSync('dist/rk','../rk',{recursive:true})
