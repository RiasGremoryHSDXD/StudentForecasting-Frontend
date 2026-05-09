// Configure your backend URL here when deploying to Vercel (e.g., 'https://your-backend-app.vercel.app')
const BACKEND_URL = ''; // Leave empty for local development

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('prediction-form');
    const submitBtn = document.getElementById('submit-btn');
    const resultPlaceholder = document.getElementById('result-placeholder');
    const resultContent = document.getElementById('result-content');
    const predictedScoreEl = document.getElementById('predicted-score');
    const gradeCategoryEl = document.getElementById('grade-category');
    const indicatorFill = document.getElementById('indicator-fill');
    const categoryCard = document.getElementById('category-card');
    const aiFeedbackCard = document.getElementById('ai-feedback-card');
    const aiFeedbackText = document.getElementById('ai-feedback-text');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // UI Loading State
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Gather data
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        try {
            const endpoint = BACKEND_URL ? `${BACKEND_URL}/predict/` : '/predict/';
            const response = await fetch(endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();

            if (response.ok) {
                displayResult(result);
            } else {
                alert(`Error: ${result.error}`);
            }
        } catch (error) {
            console.error('Error during prediction:', error);
            alert('An error occurred while making the prediction. Please check the console.');
        } finally {
            // Remove loading state
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
        }
    });

    function displayResult(result) {
        // Hide placeholder, show content
        resultPlaceholder.classList.add('hidden');
        resultContent.classList.remove('hidden');

        // Animate Score Counter
        animateValue(predictedScoreEl, 0, result.predicted_score, 1000);

        // Set Category and colors
        const category = result.grade_category;
        gradeCategoryEl.textContent = category;

        // Reset styling
        categoryCard.style.borderColor = 'rgba(255, 255, 255, 0.05)';
        indicatorFill.style.backgroundColor = 'var(--primary)';
        gradeCategoryEl.style.color = 'var(--text-main)';

        // Apply specific styles based on category
        // 'Needs Improvement', 'Average', 'Good', 'Excellent'
        setTimeout(() => {
            if (category === 'Needs Improvement') {
                indicatorFill.style.width = '25%';
                indicatorFill.style.backgroundColor = 'var(--grade-needs-improvement)';
                gradeCategoryEl.style.color = 'var(--grade-needs-improvement)';
                categoryCard.style.borderColor = 'rgba(239, 68, 68, 0.3)';
            } else if (category === 'Average') {
                indicatorFill.style.width = '50%';
                indicatorFill.style.backgroundColor = 'var(--grade-average)';
                gradeCategoryEl.style.color = 'var(--grade-average)';
                categoryCard.style.borderColor = 'rgba(245, 158, 11, 0.3)';
            } else if (category === 'Good') {
                indicatorFill.style.width = '75%';
                indicatorFill.style.backgroundColor = 'var(--grade-good)';
                gradeCategoryEl.style.color = 'var(--grade-good)';
                categoryCard.style.borderColor = 'rgba(59, 130, 246, 0.3)';
            } else if (category === 'Excellent') {
                indicatorFill.style.width = '100%';
                indicatorFill.style.backgroundColor = 'var(--grade-excellent)';
                gradeCategoryEl.style.color = 'var(--grade-excellent)';
                categoryCard.style.borderColor = 'rgba(16, 185, 129, 0.3)';
            }
            
            // Show AI Feedback
            if (result.ai_feedback) {
                aiFeedbackCard.classList.remove('hidden');
                aiFeedbackText.textContent = '';
                typeWriter(result.ai_feedback, aiFeedbackText, 20);
            }
        }, 100);
    }
    
    function typeWriter(text, element, speed) {
        let i = 0;
        function type() {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            // Easing function: easeOutQuart
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            obj.innerHTML = (progress * (end - start) + start).toFixed(2);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                obj.innerHTML = end.toFixed(2);
            }
        };
        window.requestAnimationFrame(step);
    }
});
