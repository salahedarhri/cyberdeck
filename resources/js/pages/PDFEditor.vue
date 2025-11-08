<script setup lang="ts">
import { ref } from 'vue';
import { PDFDocument } from 'pdf-lib';
import { Download, Trash2, FileInput } from 'lucide-vue-next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Navbar from '@/components/Navbar.vue';

const pdfDoc = ref<PDFDocument | null>(null);
const selectedPages = ref<Set<number>>(new Set());

const handleUpload = async (e: Event) => {
  const file = (e.target as HTMLInputElement).files?.[0];
  if (!file) return;

  const buffer = await file.arrayBuffer();
  pdfDoc.value = await PDFDocument.load(buffer);
};

const handleDelete = async () => {
  if (!pdfDoc.value || selectedPages.value.size === 0) return;
  
  const newPdf = await PDFDocument.create();
  const pagesToKeep = Array.from({ length: pdfDoc.value.getPageCount() }, (_, i) => i)
    .filter(i => !selectedPages.value.has(i));

  for (const index of pagesToKeep) {
    const [page] = await newPdf.copyPages(pdfDoc.value, [index]);
    newPdf.addPage(page);
  }

  pdfDoc.value = newPdf;
  selectedPages.value.clear();
};

const handleDownload = async () => {
  if (!pdfDoc.value) return;
  
  const bytes = await pdfDoc.value.save();
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  
  const a = document.createElement('a');
  a.href = url;
  a.download = 'edited-document.pdf';
  a.click();
  
  URL.revokeObjectURL(url);
};
</script>

<template>
  <Navbar></Navbar>
  <div class="max-w-3xl mx-auto p-6 space-y-6">
    <div class="space-y-2">
      <Label class="text-sm font-medium">PDF File</Label>
      <div class="flex items-center gap-2">
        <Input 
          type="file" 
          accept=".pdf" 
          @change="handleUpload"
          class="w-full"
        />
        <FileInput class="w-5 h-5 text-gray-500" />
      </div>
    </div>

    <div v-if="pdfDoc" class="space-y-4">
      <Label class="text-sm font-medium">Pages ({{ pdfDoc.getPageCount() }})</Label>
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        <div
          v-for="i in pdfDoc.getPageCount()"
          :key="i"
          @click="selectedPages.has(i - 1) 
            ? selectedPages.delete(i - 1) 
            : selectedPages.add(i - 1)"
          class="relative border rounded-lg p-4 flex flex-col items-center justify-center cursor-pointer transition-colors"
          :class="{
            'border-primary bg-primary/10': selectedPages.has(i - 1),
            'border-gray-200 hover:border-gray-300': !selectedPages.has(i - 1)
          }"
        >
          <div class="w-10 h-14 bg-gray-100 flex items-center justify-center rounded">
            <span class="text-xs text-gray-500">{{ i }}</span>
          </div>
          <span class="mt-2 text-sm font-medium">Page {{ i }}</span>
          <div 
            v-if="selectedPages.has(i - 1)"
            class="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center text-white"
          >
            <span class="text-xs">{{ Array.from(selectedPages).indexOf(i - 1) + 1 }}</span>
          </div>
        </div>
      </div>

      <div class="flex gap-2 pt-4">
        <Button
          variant="destructive"
          @click="handleDelete"
          :disabled="selectedPages.size === 0"
        >
          <Trash2 class="w-4 h-4 mr-2" />
          Delete Selected
        </Button>
        
        <Button
          @click="handleDownload"
        >
          <Download class="w-4 h-4 mr-2" />
          Download PDF
        </Button>
      </div>
    </div>

    <div v-else class="border-2 border-dashed rounded-lg p-12 flex flex-col items-center justify-center text-center">
      <FileInput class="w-10 h-10 text-gray-400 mb-4" />
      <h3 class="text-lg font-medium text-gray-900 dark:text-gray-100">Upload a PDF file</h3>
      <p class="text-sm text-gray-500 mt-1">Drag and drop or click to browse</p>
    </div>
  </div>
</template>