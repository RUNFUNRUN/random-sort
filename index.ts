try {
  // Read names from name-list.txt
  const file = Bun.file("name-list.txt");
  const content = await file.text();

  // Split by newlines and filter out empty lines
  const names = content.split('\n').filter(name => name.trim() !== '');

  if (names.length === 0) {
    console.log("No names found in name-list.txt");
    process.exit(1);
  }

  // Shuffle the array using Fisher-Yates algorithm
  for (let i = names.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const nameI = names[i];
    const nameJ = names[j];
    if (nameI !== undefined && nameJ !== undefined) {
      names[i] = nameJ;
      names[j] = nameI;
    }
  }

  // Write shuffled names to result.txt
  const shuffledContent = names.join('\n');
  await Bun.write("result.txt", shuffledContent);

  console.log(`Successfully shuffled ${names.length} names and saved to result.txt`);

} catch (error) {
  if (error instanceof Error && error.message.includes('ENOENT')) {
    console.error("Error: name-list.txt file not found. Please create this file with names separated by newlines.");
  } else {
    console.error("Error:", error);
  }
  process.exit(1);
}