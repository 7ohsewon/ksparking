// ==========================================
// [필독] 구글 시트 웹 앱 URL을 아래에 붙여넣어 주세요!
// ==========================================
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyEPWUGbChMzVZ5dKc39bTf1h6dmJXgnELyfKu-QygRslxhwCXMPddIDJZQfYBEir5gJA/exec"; 

document.getElementById('parkingForm').addEventListener('submit', async function(e) {
    e.preventDefault();

    if (SCRIPT_URL === "여기에_복사한_URL을_붙여넣으세요") {
        alert("구글 시트 연동 URL이 설정되지 않았습니다. app.js 파일의 첫 줄을 수정해 주세요!");
        return;
    }

    const form = this;
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const spinner = submitBtn.querySelector('.spinner');

    // Basic Validation
    const phone = document.getElementById('phone').value;
    if (phone.includes('-')) {
        showModal('입력 오류', '전화번호는 - 없이 숫자만 입력해주세요.', false);
        return;
    }

    // Loading state
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    spinner.style.display = 'block';

    try {
        const formData = new FormData(form);
        await fetch(SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors', // 구글 시트 연동 시 CORS 에러 방지용
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams(formData).toString()
        });

        // no-cors 모드에서는 응답(response)을 읽을 수 없으므로 성공으로 간주합니다.
        showModal('신청 완료', '주차권 신청이 성공적으로 접수되었습니다.', true);
        form.reset(); // Clear form
    } catch (error) {
        showModal('오류 발생', '네트워크 오류가 발생했습니다. 잠시 후 다시 시도해주세요.', false);
    } finally {
        // Reset loading state
        submitBtn.disabled = false;
        btnText.style.display = 'block';
        spinner.style.display = 'none';
    }
});

function showModal(title, message, isSuccess) {
    const modal = document.getElementById('resultModal');
    const modalIcon = document.getElementById('modalIcon');
    const modalTitle = document.getElementById('modalTitle');
    const modalMessage = document.getElementById('modalMessage');

    modalTitle.textContent = title;
    modalMessage.textContent = message;

    if (isSuccess) {
        modalIcon.textContent = '✓';
        modalIcon.className = 'modal-icon';
    } else {
        modalIcon.textContent = '!';
        modalIcon.className = 'modal-icon error';
    }

    modal.classList.add('show');
}

function closeModal() {
    const modal = document.getElementById('resultModal');
    modal.classList.remove('show');
}

// Close modal on outside click
window.onclick = function(event) {
    const modal = document.getElementById('resultModal');
    if (event.target == modal) {
        closeModal();
    }
}

// Dark Mode Toggle Logic
const themeToggle = document.getElementById('themeToggle');
const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)');

// Check saved theme or system preference
const currentTheme = localStorage.getItem('theme');
if (currentTheme == 'dark' || (!currentTheme && prefersDarkScheme.matches)) {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = '☀️';
} else {
    themeToggle.textContent = '🌙';
}

themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('dark-mode');
    let theme = 'light';
    if (document.body.classList.contains('dark-mode')) {
        theme = 'dark';
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }
    localStorage.setItem('theme', theme);
});
