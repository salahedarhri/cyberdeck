<script setup lang="ts">
    import { Head, Link } from '@inertiajs/vue3';
    import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, navigationMenuTriggerStyle } from '@/components/ui/navigation-menu'
    import { Button } from '@/components/ui/button'
    import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
    import { Icon } from '@iconify/vue'
    import { useColorMode } from '@vueuse/core'
    import { ref } from 'vue'
    import { Menu, X } from 'lucide-vue-next';

    const isOpen = ref(false)
    const mode = useColorMode()
    const components: { title: string, href: string, description: string }[] = [
    { title: 'Alert Dialog', href: '/docs/components/alert-dialog',
        description:
        'A modal dialog that interrupts the user with important content and expects a response.',},
    { title: 'Hover Card', href: '/docs/components/hover-card',
        description:
        'For sighted users to preview content available behind a link.',},
    { title: 'Progress', href: '/docs/components/progress',
        description:
        'Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.',},
    { title: 'Scroll-area', href: '/docs/components/scroll-area',
        description: 'Visually or semantically separates content.',},
    { title: 'Tabs', href: '/docs/components/tabs',
        description:
        'A set of layered sections of content—known as tab panels—that are displayed one at a time.',},
    { title: 'Tooltip', href: '/docs/components/tooltip',
        description:
        'A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.',},
    ];
</script>

<template>
  <header class="w-full border-b px-4 py-2 flex flex-col md:flex-row md:items-center md:justify-between">

    <!-- Top Row: Logo + Hamburger (Mobile) -->
    <div class="flex items-center justify-between">
      <h1 class="text-lg font-semibold">CyberDeck</h1>
      <!-- Hamburger Button -->
      <button @click="isOpen = !isOpen" class="md:hidden focus:outline-none">
        <Menu v-if="!isOpen"/>
        <X v-else/>
      </button>
    </div>

    <!-- Mobile Navigation (Dropdown) -->
    <div class="mt-4 flex-col gap-4 md:mt-0 md:flex md:flex-row md:items-center" :class="{ 'flex': isOpen, 'hidden': !isOpen }">
      <!-- Navigation Items -->
      <NavigationMenu class="w-full md:w-auto">
        <NavigationMenuList class="flex flex-col md:flex-row gap-2">
          <NavigationMenuItem>
            <NavigationMenuTrigger>Getting started</NavigationMenuTrigger>
            <NavigationMenuContent>
              <!-- Your content -->
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Components</NavigationMenuTrigger>
            <NavigationMenuContent>
              <!-- Your content -->
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink href="/docs/introduction" :class="navigationMenuTriggerStyle()">
              Documentation
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      <!-- Auth & Theme -->
      <div class="flex flex-col md:flex-row gap-2 mt-2 md:mt-0 md:ml-4">
        <Link
          v-if="$page.props.auth.user"
          :href="route('dashboard')"
          class="btn"
        >
          Dashboard
        </Link>
        <template v-else>
          <Link :href="route('login')" class="btn">Log in</Link>
          <Link :href="route('register')" class="btn">Register</Link>
        </template>

        <DropdownMenu>
          <DropdownMenuTrigger as-child>
            <Button variant="outline" size="icon">
              <Icon icon="radix-icons:moon" class="h-5 w-5 dark:hidden" />
              <Icon icon="radix-icons:sun" class="h-5 w-5 hidden dark:block" />
              <span class="sr-only">Toggle theme</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem @click="mode = 'light'">Light</DropdownMenuItem>
            <DropdownMenuItem @click="mode = 'dark'">Dark</DropdownMenuItem>
            <DropdownMenuItem @click="mode = 'auto'">System</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  </header>
</template>

