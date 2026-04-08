<template>
  <div class="flex min-h-screen flex-col bg-white">
    <div class="sticky top-0 z-50">
      <LayoutAnnouncementTicker />
      <LayoutAppHeader />
    </div>
    <main class="min-h-0 flex-1">
      <slot />
    </main>
    <LayoutAppFooter />
    <LayoutAppChatFab />
  </div>
</template>
