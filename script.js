// === CẤU HÌNH API ===
// Dựa vào hình ảnh, endpoint của bạn tên là 'testimonials'
// Nếu chạy không được, hãy kiểm tra lại xem tên resource là 'reviews' hay 'testimonials' nhé
const API_URL = 'https://69137a07f34a2ff1170c1b32.mockapi.io/testimonials'; 

async function fetchReviews() {
    const container = document.getElementById('testimonial-container');
    
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error('Lỗi kết nối API (404 Not Found)');
        }

        const data = await response.json();

        // Xóa thông báo "Đang tải..."
        container.innerHTML = '';

        if (data.length === 0) {
            container.innerHTML = '<p class="error-msg">Chưa có dữ liệu nào trên MockAPI.</p>';
            return;
        }

        // Lấy 3 đánh giá đầu tiên
        const itemsToShow = data.slice(0, 3);

        itemsToShow.forEach(item => {
            const card = document.createElement('div');
            card.className = 'review-card';

            // Mặc định 5 sao vì API không có trường rating
            let starsHtml = '';
            for (let i = 0; i < 5; i++) {
                starsHtml += '<i class="fa-solid fa-star"></i> ';
            }

            // --- PHẦN QUAN TRỌNG ĐÃ SỬA ---
            // 1. Dùng item.message thay vì item.comment
            // 2. Dùng 'Việt Nam' hoặc 'Khách hàng' thay vì item.location (vì API không có)
            
            card.innerHTML = `
                <div class="stars">${starsHtml}</div>
                
                <p class="comment">${item.message}</p>
                
                <div class="user-profile">
                    <img src="${item.avatar}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/50'">
                    <div class="user-info">
                        <h4>${item.name}</h4>
                        <span>Việt Nam</span> 
                    </div>
                </div>
            `;

            container.appendChild(card);
        });

    } catch (error) {
        console.error('Lỗi:', error);
        container.innerHTML = `<p class="error-msg">Lỗi: Không tìm thấy dữ liệu. <br> Hãy kiểm tra xem tên Resource trên MockAPI là 'reviews' hay 'testimonials' nhé.</p>`;
    }
}

document.addEventListener('DOMContentLoaded', fetchReviews);