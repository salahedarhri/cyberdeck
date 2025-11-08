<script setup lang="ts">
import Navbar from '@/components/Navbar.vue';
</script>

<template>

  <!-- navbar -->
  <Navbar></Navbar>

  <section class="max-w-5xl mx-auto px-4 py-16">
  <!-- Animated gradient header -->
  <div class="text-center mb-16">
    <h1 class="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-500 dark:from-blue-400 dark:to-purple-300 animate-gradient bg-[length:200%_200%]">
      CYBERDECK
    </h1>
    <p class="text-lg text-gray-600 dark:text-gray-300 mt-4 max-w-2xl mx-auto">
      Tous les outils au bout de vos doigts pour booster votre productivité
    </p>
  </div>

  <!-- Grid layout with image and content -->
  <div class="grid md:grid-cols-2 gap-12 items-center">
    <!-- Left column - text content -->
    <div class="space-y-6">
      <h2 class="text-2xl font-bold text-gray-800 dark:text-white">
        <span class="inline-block mr-2">🚀</span>
        Passez au niveau supérieur
      </h2>
      <p class="text-gray-600 dark:text-gray-300 text-lg leading-relaxed">
        Une collection d'outils premium spécialement conçus pour les développeurs web, designers et programmeurs. Optimisez votre workflow avec nos solutions tout-en-un.
      </p>
      
      <!-- Tool cards with hover animations -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">
        <a href="/pdf" class="group relative p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900/30 dark:to-purple-900/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div class="relative z-10">
            <h3 class="font-semibold text-gray-800 dark:text-white">PDF Editor</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Éditez et annotez vos PDF</p>
          </div>
        </a>
        
        <a href="#" class="group relative p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/30 dark:to-blue-900/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div class="relative z-10">
            <h3 class="font-semibold text-gray-800 dark:text-white">Video Downloader</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Téléchargez des vidéos</p>
          </div>
        </a>
        
        <a href="#" class="group relative p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden">
          <div class="absolute inset-0 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/30 dark:to-pink-900/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div class="relative z-10">
            <h3 class="font-semibold text-gray-800 dark:text-white">Code Space</h3>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Environnement de développement</p>
          </div>
        </a>
        
        <div class="group relative p-6 bg-gradient-to-br from-gray-100 to-white dark:from-gray-800 dark:to-gray-900 rounded-xl shadow-md border border-gray-200 dark:border-gray-700">
          <h3 class="font-semibold text-gray-800 dark:text-white">Et bien plus...</h3>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Découvrez tous nos outils</p>
        </div>
      </div>
    </div>
    
    <!-- Right column - image -->
    <div class="relative">
      <div class="relative aspect-square w-full rounded-2xl overflow-hidden shadow-xl">
        <!-- Modern illustration of a dashboard -->
        <img 
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
          alt="Developer tools dashboard"
          class="w-full h-full object-cover animate-fade-in opacity-0"
          style="animation-delay: 200ms; animation-fill-mode: forwards;"
          loading="lazy"
        >
        <div class="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
      </div>
      
      <!-- Floating elements (decoration) -->
      <div class="absolute -top-6 -left-6 w-24 h-24 rounded-full bg-blue-500/10 blur-xl animate-float"></div>
      <div class="absolute -bottom-8 -right-8 w-32 h-32 rounded-full bg-purple-500/10 blur-xl animate-float" style="animation-delay: 2s;"></div>
    </div>
  </div>
</section>




</template>

<style>
  @keyframes gradient {
    0% { background-position: 0% 50%; }
    50% { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  
  @keyframes fade-in {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  
  @keyframes float {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-20px); }
  }
  
  .animate-gradient {
    animation: gradient 6s ease infinite;
  }
  
  .animate-fade-in {
    animation: fade-in 0.6s ease-out forwards;
  }
  
  .animate-float {
    animation: float 6s ease-in-out infinite;
  }
</style>