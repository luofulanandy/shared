import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Configuration
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const IMG_DIR = path.join(__dirname, './public/img');
const IMG_PREFIX = 'img-';
const IMG_EXTENSION = '.jpg';

// Function to shuffle array using Fisher-Yates algorithm
function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Function to get all image files
function getImageFiles() {
  try {
    const files = fs.readdirSync(IMG_DIR);
    return files.filter(file => 
      file.startsWith(IMG_PREFIX) && 
      file.endsWith(IMG_EXTENSION)
    ).sort();
  } catch (error) {
    console.error('Error reading directory:', error);
    return [];
  }
}

// Function to extract number from filename
function extractNumber(filename) {
  const match = filename.match(new RegExp(`${IMG_PREFIX}(\\d+)${IMG_EXTENSION}`));
  return match ? parseInt(match[1]) : null;
}

// Function to rename files
function renameFile(oldPath, newPath) {
  try {
    fs.renameSync(oldPath, newPath);
    console.log(`✓ Renamed: ${path.basename(oldPath)} → ${path.basename(newPath)}`);
    return true;
  } catch (error) {
    console.error(`✗ Failed to rename ${path.basename(oldPath)}:`, error.message);
    return false;
  }
}

// Main function to shuffle image files
function shuffleImageFiles() {
  console.log('🔄 Starting image file shuffle...\n');
  
  // Get all image files
  const imageFiles = getImageFiles();
  
  if (imageFiles.length === 0) {
    console.log('❌ No image files found!');
    return;
  }
  
  console.log(`📁 Found ${imageFiles.length} image files:`);
  imageFiles.forEach(file => console.log(`   ${file}`));
  console.log('');
  
  // Extract numbers and create mapping
  const fileMap = imageFiles.map(file => ({
    filename: file,
    number: extractNumber(file)
  })).filter(item => item.number !== null);
  
  // Create shuffled order
  const numbers = fileMap.map(item => item.number);
  const shuffledNumbers = shuffleArray(numbers);
  
  console.log('🔄 Shuffling order:');
  console.log(`   Original: [${numbers.join(', ')}]`);
  console.log(`   Shuffled: [${shuffledNumbers.join(', ')}]`);
  console.log('');
  
  // Create temporary names to avoid conflicts
  const tempPrefix = 'temp_';
  let successCount = 0;
  let failCount = 0;
  
  // Step 1: Rename to temporary names
  console.log('📝 Step 1: Creating temporary names...');
  for (let i = 0; i < fileMap.length; i++) {
    const oldFile = fileMap[i].filename;
    const newNumber = shuffledNumbers[i];
    const tempName = `${tempPrefix}${IMG_PREFIX}${newNumber}${IMG_EXTENSION}`;
    
    const oldPath = path.join(IMG_DIR, oldFile);
    const tempPath = path.join(IMG_DIR, tempName);
    
    if (renameFile(oldPath, tempPath)) {
      successCount++;
    } else {
      failCount++;
    }
  }
  
  console.log('');
  
  // Step 2: Rename from temporary to final names
  console.log('📝 Step 2: Creating final names...');
  for (let i = 0; i < fileMap.length; i++) {
    const newNumber = shuffledNumbers[i];
    const tempName = `${tempPrefix}${IMG_PREFIX}${newNumber}${IMG_EXTENSION}`;
    const finalName = `${IMG_PREFIX}${newNumber}${IMG_EXTENSION}`;
    
    const tempPath = path.join(IMG_DIR, tempName);
    const finalPath = path.join(IMG_DIR, finalName);
    
    if (renameFile(tempPath, finalPath)) {
      successCount++;
    } else {
      failCount++;
    }
  }
  
  console.log('');
  console.log('🎉 Shuffle complete!');
  console.log(`✅ Successful operations: ${successCount}`);
  console.log(`❌ Failed operations: ${failCount}`);
  
  // Show final result
  const finalFiles = getImageFiles();
  console.log('\n📁 Final file order:');
  finalFiles.forEach(file => console.log(`   ${file}`));
}

// Backup function (optional)
function backupImages() {
  const backupDir = path.join(IMG_DIR, '../img-backup');
  
  try {
    if (!fs.existsSync(backupDir)) {
      fs.mkdirSync(backupDir, { recursive: true });
    }
    
    const imageFiles = getImageFiles();
    console.log('💾 Creating backup...');
    
    imageFiles.forEach(file => {
      const sourcePath = path.join(IMG_DIR, file);
      const backupPath = path.join(backupDir, file);
      fs.copyFileSync(sourcePath, backupPath);
    });
    
    console.log(`✅ Backup created in: ${backupDir}`);
  } catch (error) {
    console.error('❌ Backup failed:', error.message);
  }
}

// Run the script
// Uncomment the next line if you want to create a backup first
// backupImages();

shuffleImageFiles();

export { shuffleImageFiles, backupImages };
