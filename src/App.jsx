import { useState } from 'react'
import UserCard from './components/UserCard'
import ProductCard from './components/ProductCard'
import { hide } from '@popperjs/core';

function App() {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const users = [
    {
      id: 1,
      name: 'รชฏ ศรีแก้วช่วง',
      role: 'Head Barista & Health Consultant', // อัปเดต Role
      email: 'ninetnine0327@gmail.com',
      phone: '084-050-0725',
      image: '12.jpg '
    }
  ];

// ✨ ชุดสินค้าใหม่: เครื่องดื่มสุขภาพและกาแฟพรีเมียม
const products = [
  {
    id: 1,
    name: 'อเมริกาโน่เย็น สูตรคั่วกลาง',
    price: 95,
    category: 'Premium Coffee',
    description: '☕️ กาแฟอาราบิก้าคั่วกลาง รสชาติกลมกล่อม หอมกลิ่นถั่วและช็อกโกแลตอ่อน ๆ.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJisfc_Q32KCaLTRg0K29mVS1P11jclvrS-g&s'
  },
  {
    id: 2,
    name: 'ลาเต้ร้อน ออร์แกนิค',
    price: 110,
    category: 'Premium Coffee',
    description: '🥛 ลาเต้นุ่ม ๆ พร้อมฟองนมละเอียด ใช้เมล็ดกาแฟออร์แกนิคแท้ 100%.',
    image: 'https://s359.kapook.com/pagebuilder/937cadcd-2fed-4cca-a111-8bad7fbd54f8.jpg'
  },
  {
    id: 3,
    name: 'มัทฉะลาเต้ ไม่มีน้ำตาล',
    price: 130,
    category: 'Premium Coffee',
    description: '🍵 ชาเขียวมัทฉะเกรดพรีเมียมจากญี่ปุ่น ชงกับนมโอ๊ต ปราศจากน้ำตาล หอมมัน.',
    image: 'https://halal.co.th/storages/products/750235.jpg'
  },
  {
    id: 4,
    name: 'สมูทตี้ดีท็อกซ์ (เขียว)',
    price: 145,
    category: 'Healthy Smoothie',
    description: '🥬 กล้วย, ผักโขม, แอปเปิ้ลเขียว, เมล็ดเจีย. ช่วยล้างสารพิษและเพิ่มไฟเบอร์.',
    image: 'https://image.makewebeasy.net/makeweb/r_1920x1920/sZdIshxri/BLOG/green_smoothie_detox_01.jpg?v=202405291424'
  },
  {
    id: 5,
    name: 'เบอร์รี่บูสเตอร์ สมูทตี้',
    price: 160,
    category: 'Healthy Smoothie',
    description: '🫐 บลูเบอร์รี, สตรอว์เบอร์รี, โยเกิร์ตไขมันต่ำ. อุดมด้วยสารต้านอนุมูลอิสระ.',
    image: 'https://image.makewebeasy.net/makeweb/m_1920x0/aSAKumEHs/DefaultData/Booter_Power_%E0%B8%AB%E0%B8%A1%E0%B8%94%E0%B8%AB%E0%B9%88%E0%B8%A7%E0%B8%87%E0%B9%80%E0%B8%A3%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B9%80%E0%B8%84%E0%B8%A3%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%87%E0%B8%94%E0%B8%B7%E0%B9%88%E0%B8%A1%E0%B9%81%E0%B8%A2%E0%B8%81%E0%B8%8A%E0%B8%B1%E0%B9%89%E0%B8%99_1140_x_696_px.jpg?v=202405291424'
  },
  {
    id: 6,
    name: 'ทรอปิคอล ซันไรซ์ สมูทตี้',
    price: 135,
    category: 'Healthy Smoothie',
    description: '🥭 มะม่วง, เสาวรส, สับปะรด. ให้วิตามินซีสูง รสชาติเปรี้ยวอมหวาน สดชื่น.',
    image: 'https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1a/d9/49/c9/smoothie-bowl.jpg?w=900&h=500&s=1'
  },
  {
    id: 7,
    name: 'น้ำผักผลไม้สกัดเย็น (Beet)',
    price: 120,
    category: 'Cold-Pressed Juice',
    description: '🥕 บีทรูท, แครอท, ขิง, แอปเปิ้ล. ช่วยบำรุงเลือดและระบบภูมิคุ้มกัน.',
    image: 'https://img.wongnai.com/p/256x256/2023/11/18/dc3e9c5576d04cc498053d58b9698d39.jpg'
  },
  {
    id: 8,
    name: 'น้ำผักสกัดเย็น (Green Power)',
    price: 130,
    category: 'Cold-Pressed Juice',
    description: '🥒 ขึ้นฉ่าย, แตงกวา, ผักเคล, มะนาว. ดีท็อกซ์ตับและผิวพรรณอย่างล้ำลึก.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSOgbWA1q3FifDJl5ZHYL2dcCGPWViNT0TfFA&s'
  },
  {
    id: 9,
    name: 'สปาร์คกลิ้ง เอสเพรสโซ่',
    price: 105,
    category: 'Specialty Drink',
    description: '✨ ช็อตเอสเพรสโซ่เข้มข้น ผสมโซดาและน้ำเลมอน. ซ่า สดชื่น ตื่นตัวทันที.',
    image: 'https://obs-ect.line-scdn.net/r/ect/ect/cj1mc3ViZWZkMmtzdXUmcz1qcDYmdD1tJnU9MWZ2MnVoYmpvNDNnMCZpPTA'
  },
  {
    id: 10,
    name: 'ดาร์ก ช็อกโกแลตเย็น 100%',
    price: 140,
    category: 'Specialty Drink',
    description: '🍫 ช็อกโกแลตแท้ 100% ไม่ผสมนมข้น. รสชาติเข้มข้นและขมลึก สุขภาพดีแบบไม่รู้สึกผิด.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQhIRgClA17N2DmxTGQ0hq38rUq7NSRyCWb5g&s'
  },
  {
    id: 11,
    name: 'ชาดำเย็นหมัก (Kombucha)',
    price: 155,
    category: 'Specialty Drink',
    description: '🍄 คอมบูชาชาดำหมักธรรมชาติ รสชาติอมเปรี้ยวหวาน ช่วยปรับสมดุลลำไส้.',
    image: 'https://www.nestleprofessional.co.th/sites/default/files/styles/np_recipe_detail_2x/public/2022-04/nestea-black-tea-540x400.webp?itok=_y1LHE_i'
  },
  {
    id: 12,
    name: 'คั่วกลิ้งคอฟฟี่ ฟิวชั่น',
    price: 115,
    category: 'Specialty Drink',
    description: '🌶️ กาแฟฟิวชั่นรสจัดจ้าน! ผสมผสานความเผ็ดร้อนของเครื่องเทศใต้เข้ากับความเข้มของกาแฟ.',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_5XpuaXhN8zs5uIE0Va8Uhwfza4oeU_0_CQ&s' // (ภาพตัวอย่างอาจไม่ตรง 100% แต่เป็นไอเดียของเครื่องดื่มแปลกใหม่)
  }
];

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="container my-5">
      
      {/* Header Center - เปลี่ยนชื่อร้าน */}
      <header className="text-center mb-5">
        <h1 className="display-4 fw-bold text-success">🌿 Ratklao Cafe & Health Bar ☕</h1>
        <p className="lead text-muted">"เติมพลังกาย สู่ความสดชื่น"</p>
      </header>

      {/* Section: Users */}
      <section className="mb-5">
        <h2 className="mb-4 text-center text-success">🧑‍🔬 ผู้เชี่ยวชาญด้านสุขภาพและกาแฟ</h2>
        <div className="row justify-content-center">
          {users.map((user) => (
            <UserCard
              key={user.id}
              name={user.name}
              role={user.role}
              email={user.email}
              phone={user.phone}
              image={user.image}
            />
          ))}
        </div>
      </section>

      {/* Section: Products with Filter */}
      <section>
        <div className="text-center mb-4">
          <h2 className="mb-3 text-success">🍹 เมนูเครื่องดื่มเพื่อสุขภาพ</h2>
          
          {/* Filter Buttons Center - ปรับสีให้เข้ากับธีมสุขภาพ */}
          <div className="btn-group" role="group">
            {categories.map(category => (
              <button
                key={category}
                type="button"
                className={`btn ${
                  selectedCategory === category 
                    ? 'btn-success' // เปลี่ยนสีเป็นสีเขียว (Success)
                    : 'btn-outline-success' // เปลี่ยนสีเป็นสีเขียว (Outline Success)
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="row justify-content-center">
          {filteredProducts.map(product => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="alert alert-info text-center mt-4">
            ไม่มีสินค้าในหมวดหมู่นี้ 🥺 ลองเลือกหมวดอื่นดูสิคะ
          </div>
        )}
      </section>
    </div>
  )
}

export default App