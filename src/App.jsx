const courses = [
  {
    id: 1,
    category: "Development",
    categoryBg: "#16a34a",
    title: "React สำหรับมือใหม่",
    description:
      "เรียนรู้ React ตั้งแต่พื้นฐาน พัฒนาเว็บแอปสมัยใหม่ด้วยหลักการที่ใช้ได้จริง",
    lessons: 15,
    students: "1,200",
    rating: 4.8,
    instructor: "อาจารย์ ณัฐวุฒิ สุทธิ",
    price: "1,290",
    image:
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=220&fit=crop",
  },
  {
    id: 2,
    category: "Design",
    categoryBg: "#7c3aed",
    title: "UI/UX Design Fundamentals",
    description:
      "เรียนรู้หลักการออกแบบ UI/UX ตั้งแต่ Design Thinking จนถึง Figma",
    lessons: 15,
    students: "890",
    rating: 4.9,
    instructor: "ผศ.ดร. สุภาพร ศรีวรุฒ",
    price: "1,590",
    image:
      "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=220&fit=crop",
  },
  {
    id: 3,
    category: "Marketing",
    categoryBg: "#dc2626",
    title: "Digital Marketing 101",
    description:
      "เรียนรู้การตลาดดิจิทัลตั้งแต่พื้นฐาน SEO จนถึงการยิงโฆษณาแบบมืออาชีพ",
    lessons: 10,
    students: "2,100",
    rating: 4.6,
    instructor: "คุณชลธิชา กาญจนพันธุ์",
    price: "990",
    image:
      "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?w=400&h=220&fit=crop",
  },
  {
    id: 4,
    category: "Business",
    categoryBg: "#2563eb",
    title: "Business Analytics with Excel",
    description:
      "วิเคราะห์ข้อมูลธุรกิจอย่างมืออาชีพ สร้าง Dashboard ด้วย Excel",
    lessons: 34,
    students: "900",
    rating: 4.7,
    instructor: "ดร. สมชาย วงศ์สุวรรณ",
    price: "1,190",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=220&fit=crop",
  },
  {
    id: 5,
    category: "Development",
    categoryBg: "#16a34a",
    title: "Python สำหรับ Data Science",
    description:
      "เรียนรู้ Python เพื่อวิเคราะห์ข้อมูล Machine Learning ตั้งแต่เริ่มต้น",
    lessons: 75,
    students: "1,500",
    rating: 4.9,
    instructor: "รศ.ดร. ปิยะ ธีรกุลวานิช",
    price: "1,890",
    image:
      "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=220&fit=crop",
  },
  {
    id: 6,
    category: "Design",
    categoryBg: "#7c3aed",
    title: "Graphic Design with Canva",
    description:
      "สร้างงานกราฟิกสวยงาม โลโก้ Infographic โปสเตอร์ ได้ในทุกอุปกรณ์",
    lessons: 41,
    students: "3,100",
    rating: 4.5,
    instructor: "คุณสุดาภรณ์ แก้วมณีวรรณ",
    price: "790",
    image:
      "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=400&h=220&fit=crop",
  },
  {
    id: 7,
    category: "Business",
    categoryBg: "#2563eb",
    title: "Startup & Entrepreneurship",
    description:
      "เรียนรู้วิธีคิดและสร้างธุรกิจ Startup ตั้งแต่ Idea จนถึงการหาทุน",
    lessons: 41,
    students: "770",
    rating: 4.7,
    instructor: "คุณวราภรณ์ ศรีประเสริฐ",
    price: "1,390",
    image:
      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=220&fit=crop",
  },
  {
    id: 8,
    category: "Marketing",
    categoryBg: "#dc2626",
    title: "Social Media Content Strategy",
    description: "วางกลยุทธ์คอนเทนต์และเพิ่ม Engagement บนทุกแพลตฟอร์มโซเชียล",
    lessons: 43,
    students: "1,000",
    rating: 4.6,
    instructor: "คุณ ณัฐพงษ์ วงษ์ประทุม",
    price: "1,090",
    image:
      "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=220&fit=crop",
  },
];

const filters = ["ทั้งหมด", "Development", "Design", "Business", "Marketing"];

export default function App() {
  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Noto Sans Thai', 'Sarabun', sans-serif;
          background: #fff;
          color: #1a1a1a;
        }

        /* ─── Navbar ─── */
        .navbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 64px;
          height: 64px;
          background: #fff;
          border-bottom: 1px solid #f0ebe5;
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 18px;
          font-weight: 700;
          color: #1a1a1a;
          text-decoration: none;
        }

        .logo-icon {
          width: 32px;
          height: 32px;
          background: #c8591a;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 14px;
          font-weight: 800;
        }

        .navbar-links {
          display: flex;
          gap: 32px;
          list-style: none;
        }

        .navbar-links a {
          text-decoration: none;
          color: #555;
          font-size: 14px;
          font-weight: 500;
          transition: color 0.2s;
        }

        .navbar-links a:hover {
          color: #c8591a;
        }

        .btn-login {
          background: #c8591a;
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 9px 20px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }

        .btn-login:hover {
          background: #a8481a;
        }

        /* ─── Hero ─── */
        .hero {
          background: #fef3e8;
          padding: 80px 64px 48px;
          text-align: center;
        }

        .hero-badge {
          display: inline-block;
          font-size: 13px;
          color: #888;
          margin-bottom: 16px;
        }

        .hero-title {
          font-size: 52px;
          font-weight: 800;
          line-height: 1.2;
          margin-bottom: 16px;
        }

        .hero-title span {
          color: #c8591a;
        }

        .hero-desc {
          font-size: 16px;
          color: #666;
          max-width: 420px;
          margin: 0 auto 56px;
          line-height: 1.7;
        }

        /* ─── Search Bar ─── */
        .search-section {
          background: #fef3e8;
          padding: 0 64px 64px;
        }

        .search-box {
          background: #fff;
          border-radius: 12px;
          padding: 20px 24px;
          box-shadow: 0 4px 24px rgba(0,0,0,0.08);
          max-width: 900px;
          margin: 0 auto;
        }

        .search-row {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .search-input-wrap {
          display: flex;
          align-items: center;
          flex: 1;
          background: #f7f4f1;
          border-radius: 8px;
          padding: 10px 14px;
          gap: 8px;
        }

        .search-input-wrap svg {
          color: #aaa;
          flex-shrink: 0;
        }

        .search-input-wrap input {
          border: none;
          background: transparent;
          outline: none;
          font-size: 14px;
          color: #555;
          width: 100%;
        }

        .btn-search {
          background: #c8591a;
          color: #fff;
          border: none;
          border-radius: 8px;
          padding: 10px 20px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
        }

        .filter-row {
          display: flex;
          gap: 8px;
          margin-top: 14px;
          flex-wrap: wrap;
        }

        .filter-btn {
          border: 1px solid #e5e0da;
          background: #fff;
          border-radius: 20px;
          padding: 6px 16px;
          font-size: 13px;
          color: #555;
          cursor: pointer;
          transition: all 0.2s;
        }

        .filter-btn.active,
        .filter-btn:hover {
          background: #c8591a;
          border-color: #c8591a;
          color: #fff;
        }

        .filter-more {
          border: 1px solid #e5e0da;
          background: #fff;
          border-radius: 20px;
          padding: 6px 14px;
          font-size: 13px;
          color: #555;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 4px;
          margin-left: auto;
        }

        /* ─── Courses ─── */
        .courses-section {
          padding: 56px 64px;
          background: #fff;
        }

        .section-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 28px;
        }

        .section-title {
          font-size: 22px;
          font-weight: 700;
        }

        .section-more {
          font-size: 14px;
          color: #c8591a;
          text-decoration: none;
          font-weight: 500;
        }

        .courses-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        /* ─── Course Card ─── */
        .course-card {
          border: 1px solid #f0ebe5;
          border-radius: 12px;
          overflow: hidden;
          background: #fff;
          transition: box-shadow 0.2s, transform 0.2s;
        }

        .course-card:hover {
          box-shadow: 0 8px 32px rgba(0,0,0,0.10);
          transform: translateY(-2px);
        }

        .card-image-wrap {
          position: relative;
        }

        .card-image-wrap img {
          width: 100%;
          height: 160px;
          object-fit: cover;
          display: block;
        }

        .card-badge {
          position: absolute;
          top: 10px;
          left: 10px;
          border-radius: 4px;
          padding: 3px 10px;
          font-size: 11px;
          font-weight: 600;
          color: #fff;
        }

        .card-body {
          padding: 14px 16px 16px;
        }

        .card-meta {
          display: flex;
          gap: 14px;
          font-size: 12px;
          color: #888;
          margin-bottom: 8px;
        }

        .card-meta span {
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .card-title {
          font-size: 15px;
          font-weight: 700;
          margin-bottom: 6px;
          line-height: 1.4;
        }

        .card-desc {
          font-size: 12px;
          color: #777;
          line-height: 1.6;
          margin-bottom: 10px;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .card-rating {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 12px;
          margin-bottom: 12px;
        }

        .stars {
          color: #f59e0b;
          font-size: 13px;
        }

        .instructor {
          color: #888;
          font-size: 12px;
        }

        .card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 4px;
        }

        .price {
          font-size: 18px;
          font-weight: 800;
          color: #1a1a1a;
        }

        .price::before {
          content: "฿";
          font-size: 14px;
          font-weight: 600;
        }

        .btn-detail {
          background: #c8591a;
          color: #fff;
          border: none;
          border-radius: 6px;
          padding: 7px 14px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }

        .btn-detail:hover {
          background: #a8481a;
        }

        /* ─── CTA ─── */
        .cta-section {
          margin: 0 64px 56px;
          background: #c8591a;
          border-radius: 16px;
          padding: 52px 40px;
          text-align: center;
          color: #fff;
        }

        .cta-title {
          font-size: 26px;
          font-weight: 800;
          margin-bottom: 12px;
        }

        .cta-desc {
          font-size: 15px;
          opacity: 0.85;
          margin-bottom: 28px;
          line-height: 1.6;
        }

        .btn-cta {
          background: transparent;
          color: #fff;
          border: 2px solid #fff;
          border-radius: 8px;
          padding: 11px 28px;
          font-size: 15px;
          font-weight: 600;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s;
        }

        .btn-cta:hover {
          background: rgba(255,255,255,0.15);
        }

        /* ─── Footer ─── */
        .footer {
          background: #fff;
          border-top: 1px solid #f0ebe5;
          padding: 20px 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 16px;
          font-weight: 700;
          color: #1a1a1a;
        }

        .footer-copy {
          font-size: 13px;
          color: #aaa;
        }

        @media (max-width: 1024px) {
          .courses-grid { grid-template-columns: repeat(2, 1fr); }
          .navbar { padding: 0 32px; }
          .hero { padding: 60px 32px 40px; }
          .search-section { padding: 0 32px 48px; }
          .courses-section { padding: 40px 32px; }
          .cta-section { margin: 0 32px 40px; }
          .footer { padding: 20px 32px; }
        }

        @media (max-width: 640px) {
          .courses-grid { grid-template-columns: 1fr; }
          .navbar-links { display: none; }
          .hero-title { font-size: 36px; }
          .navbar { padding: 0 20px; }
          .hero { padding: 48px 20px 32px; }
          .search-section { padding: 0 20px 40px; }
          .courses-section { padding: 32px 20px; }
          .cta-section { margin: 0 20px 40px; }
          .footer { padding: 16px 20px; flex-direction: column; gap: 8px; text-align: center; }
        }
      `}</style>

      {/* Navbar */}
      <nav className="navbar">
        <a className="navbar-logo" href="#">
          <div className="logo-icon">C</div>
          CourseHub
        </a>
        <ul className="navbar-links">
          <li>
            <a href="#">คอร์สยอดนิยม</a>
          </li>
          <li>
            <a href="#">วิธีการเรียน</a>
          </li>
          <li>
            <a href="#">ติดต่อเรา</a>
          </li>
        </ul>
        <button className="btn-login">เข้าสู่ระบบ</button>
      </nav>

      {/* Hero */}
      <section className="hero">
        <span className="hero-badge">สัดส่วนของทุกหลักสูตรการ 8 อันดับ</span>
        <h1 className="hero-title">
          เรียนรู้ทักษะใหม่
          <br />
          <span>ที่เปลี่ยนชีวิตคุณ</span>
        </h1>
        <p className="hero-desc">
          ค้นพบคอร์สเรียนออนไลน์ที่ออกแบบมาอย่างดี เรียนได้ทุกทักษะราคา
          กับผู้สอนที่มีประสบการณ์จริง
        </p>
      </section>

      {/* Search */}
      <section className="search-section">
        <div className="search-box">
          <div className="search-row">
            <div className="search-input-wrap">
              <svg
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <input
                type="text"
                placeholder="ค้นหา คอร์ส, ทักษะ, หัวข้อที่สนใจ..."
              />
            </div>
            <button className="btn-search">ค้นหา</button>
          </div>
          <div className="filter-row">
            {filters.map((f, i) => (
              <button
                key={f}
                className={`filter-btn${i === 0 ? " active" : ""}`}
              >
                {f}
              </button>
            ))}
            <button className="filter-more">
              เพิ่มเติม
              <svg
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="courses-section">
        <div className="section-header">
          <h2 className="section-title">คอร์สยอดนิยม</h2>
          <a href="#" className="section-more">
            ดูทั้งหมด →
          </a>
        </div>
        <div className="courses-grid">
          {courses.map((course) => (
            <div className="course-card" key={course.id}>
              <div className="card-image-wrap">
                <img src={course.image} alt={course.title} />
                <span
                  className="card-badge"
                  style={{ background: course.categoryBg }}
                >
                  {course.category}
                </span>
              </div>
              <div className="card-body">
                <div className="card-meta">
                  <span>
                    <svg
                      width="12"
                      height="12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
                    </svg>
                    {course.lessons} บทเรียน
                  </span>
                  <span>
                    <svg
                      width="12"
                      height="12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                    {course.students} คน
                  </span>
                </div>
                <h3 className="card-title">{course.title}</h3>
                <p className="card-desc">{course.description}</p>
                <div className="card-rating">
                  <span className="stars">★</span>
                  <strong>{course.rating}</strong>
                  <span className="instructor">| {course.instructor}</span>
                </div>
                <div className="card-footer">
                  <span className="price">{course.price}</span>
                  <button className="btn-detail">ดูรายละเอียด</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <h2 className="cta-title">พร้อมเรียนรู้ไปด้วยกัน?</h2>
        <p className="cta-desc">
          เริ่มต้นการเรียนรู้วันนี้ และเปลี่ยนแปลงชีวิตตัวเองให้ดีขึ้นทุกวัน
        </p>
        <button className="btn-cta">
          ดูคอร์สทั้งหมด
          <svg
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            viewBox="0 0 24 24"
          >
            <path d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        </button>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-logo">
          <div className="logo-icon">C</div>
          CourseHub
        </div>
        <span className="footer-copy">
          © 2026 CourseHub สงวนลิขสิทธิ์ · React + Vite
        </span>
      </footer>
    </>
  );
}
