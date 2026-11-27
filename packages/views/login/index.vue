<template>
    <div class="login">
        <button @click="loginIn">login</button>
    </div>
</template>

<script lang="ts" setup>
import { getUserInfo } from '@api/user'
import { getLayoutMenus } from '@api/menu'
import { useUserStore } from '@store/user'
import { useMenuStore } from '@store/menu'
import { useAppStore } from '@store/app'
const userStore = useUserStore()
const menuStore = useMenuStore()
const appStore = useAppStore()
const $router = useRouter()
const loginIn = () => {
    getUserInfo().then(({ data }) => {
        userStore.saveInfos(data)
        return getLayoutMenus()
    }).then(({ data }) => {
        menuStore.saveMenus(data)
        $router.replace(appStore.redirect.backPath)
    })
}
</script>

<style lang="scss" scoped>
.login {
    
}
</style>