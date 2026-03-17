export class StudentAdapter {
  
  // 2. Fungsi Normalisasi (The Transformer)
  adapt(item: any): Student {
    return {
      id: Number(item.id), // Memastikan string "102" jadi number 102
      name: item.name || 'Unknown', 
      age: parseInt(item.age, 10) || 0, // Memastikan string "21" jadi number 21
      
      // Normalisasi Boolean yang tidak konsisten
      isActive: typeof item.isActive === 'boolean' 
                ? item.isActive 
                : (item.isActive === 'yes' || item.isActive === '1' || item.isActive === 'true'),
      
      score: parseFloat(item.score) || 0 // Memastikan string "89.0" jadi number 89.0
    };
  }
}