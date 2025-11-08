<script setup lang="ts">
import { Head, Link } from '@inertiajs/vue3';
import { Button } from "@/components/ui/button"
import { Menu, Mountain, Sun, Moon, X } from 'lucide-vue-next';
import { useColorMode } from '@vueuse/core'
import { ref, watch } from 'vue'

  const mode = useColorMode()
  const isDark = ref(false)
  const mobile = ref(false)

  watch(isDark, (value) => {
    mode.value = value ? 'dark' : 'light'
  })
</script>

<template>
    <Head title="Cyberdeck">
        <link rel="preconnect" href="https://rsms.me/" />
        <link rel="stylesheet" href="https://rsms.me/inter/inter.css" />
    </Head>

    <Header class="w-full flex flex-wrap items-center justify-between border md:px-6">
      <a href="/">
        <Mountain class="m-3" />
      </a>
      <div class="relative md:hidden m-3 w-6 h-6">
        <Transition name="icon">
          <Menu v-show="!mobile" @click="mobile = !mobile" class="absolute top-0 left-0 w-6 h-6 cursor-pointer" />
        </Transition>
        <Transition name="icon">
          <X v-show="mobile" @click="mobile = !mobile" class="absolute top-0 left-0 w-6 h-6 cursor-pointer" />
        </Transition>
      </div>

      <Transition name="navbar">
        <nav :class="['flex items-center gap-2 text-sm transition-all duration-300', mobile ? 'flex-col w-full p-2 border-t text-center' : 'hidden','md:flex md:flex-row md:border-0 md:p-0 md:w-auto']">
          <Link href="" class="p-2 w-full md:w-auto">Accueil</Link>
          <Link href="" class="p-2 w-full md:w-auto">à propos</Link>
          <Link href="" class="p-2 w-full md:w-auto">Gadgets</Link>
          <Link v-if="$page.props.auth.user" :href="route('dashboard')" class="p-2 w-full md:w-auto"
          >Dashboard</Link>
          <template v-else>
            <Link :href="route('login')" class="p-2 w-full md:w-auto">Log in</Link>
            <Link :href="route('register')" class="p-2 w-full md:w-auto">Register</Link>
          </template>
          <Button class="p-2 w-full md:w-auto" @click="isDark = !isDark">
            <Sun class="hidden dark:block" />
            <Moon class="dark:hidden" />
          </Button>
        </nav>
      </Transition>


    </Header>
</template>

<style scoped>
  .icon-enter-active,
  .icon-leave-active {
    transition: all 0.2s ease;
  }

  .icon-enter-from {
    opacity: 0;
    transform: scale(0.9);
  }

  .icon-enter-to {
    opacity: 1;
    transform: scale(1);
  }

  .icon-leave-from {
    opacity: 1;
    transform: scale(1);
  }

  .icon-leave-to {
    opacity: 0;
    transform: scale(0.9) rotate(90deg);
  }
</style>

