// Navigation functionality
function setActiveTab(element, tabName) {
  // Remove active class from all nav buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Add active class to clicked button
  element.classList.add('active');
  
  // Here you would typically handle the navigation logic
  console.log(`Navigating to: ${tabName}`);
  
  // Add a subtle animation feedback
  element.style.transform = 'scale(0.95)';
  setTimeout(() => {
    element.style.transform = 'scale(1)';
  }, 150);
}

// Quick access button functionality
function navigateTo(section) {
  console.log(`Navigating to: ${section}`);
  
  // Add visual feedback
  const button = event.currentTarget;
  button.style.transform = 'scale(0.95)';
  
  setTimeout(() => {
    button.style.transform = 'scale(1)';
  }, 150);
  
  // Here you would implement the actual navigation logic
  // For now, we'll just show an alert
  const sectionNames = {
    'pets': 'Meus Pets',
    'appointments': 'Consultas',
    'exams': 'Exames',
    'medications': 'Medicamentos',
    'chat': 'Chat',
    'notifications': 'Notificações'
  };
  
  // Simulate navigation with a subtle notification
  showNotification(`Abrindo ${sectionNames[section]}...`);
}

// Show notification function
function showNotification(message) {
  // Create notification element
  const notification = document.createElement('div');
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 100px;
    left: 50%;
    transform: translateX(-50%);
    background: rgba(0, 0, 0, 0.8);
    color: white;
    padding: 12px 20px;
    border-radius: 20px;
    font-size: 14px;
    z-index: 1000;
    opacity: 0;
    transition: opacity 0.3s ease;
  `;
  
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => {
    notification.style.opacity = '1';
  }, 100);
  
  // Remove after 2 seconds
  setTimeout(() => {
    notification.style.opacity = '0';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 2000);
}

// Add click animations to appointment cards
document.addEventListener('DOMContentLoaded', function() {
  const appointmentCards = document.querySelectorAll('.appointment-card');
  
  appointmentCards.forEach(card => {
    card.addEventListener('click', function() {
      this.style.transform = 'scale(0.98)';
      setTimeout(() => {
        this.style.transform = 'scale(1)';
      }, 150);
    });
  });
  
  // Add hover effects for better interactivity
  const quickButtons = document.querySelectorAll('.quick-btn');
  
  quickButtons.forEach(button => {
    button.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-2px) scale(1.02)';
    });
    
    button.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });
});

// Simulate real-time updates (optional)
function updateAppointmentTime() {
  const timeElements = document.querySelectorAll('.appointment-info p');
  const now = new Date();
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  
  // This is just a demo - in a real app, you'd fetch this from an API
  if (timeElements.length > 0) {
    const nextAppointment = `Hoje às ${currentHour + 1}:${currentMinute.toString().padStart(2, '0')} - Check-up geral`;
    timeElements[0].textContent = nextAppointment;
  }
}

// Update appointment times every minute (optional feature)
setInterval(updateAppointmentTime, 60000);
