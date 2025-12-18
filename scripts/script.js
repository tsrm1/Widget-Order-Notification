// Состояние приложения: массив объектов уведомлений
let notificationsState = [];

const notificationsContainer = document.getElementById(
  "notificationsContainer"
);
const orderForm = document.getElementById("order-form");
const actionButtons = document.getElementById("actionButtons");

// Имитация запроса к серверу
function createOrder() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ status: 200, message: "Order created" });
    }, 1000);
  });
}

// Функция получения иконки
const getIcon = (type) => {
  switch (type) {
    case "success":
      return "done";
    case "error":
      return "error";
    default:
      return "info";
  }
};

// Функция удаления из массива и DOM
function removeNotification(id, element) {
  // Удаляем из массива по ID
  notificationsState = notificationsState.filter(
    (notification) => notification.id !== id
  );
  // Анимация исчезновения перед удалением
  element.style.opacity = "0";
  element.style.transform = "translateX(20px)";
  setTimeout(() => element.remove(), 300);
}

// Конструктор уведомления
const constructNotification = (title, text, type) => {
  // const id = Date.now() + Math.random(); // Уникальный ID
  const id = Math.floor(Math.random() * 1000_000_000_000_000); // Уникальный ID
  console.log(`OrderID: ${id}`);

  // Формируем дату и время сообщения
  const localDateTime = new Date();
  console.log(`DATE1: ${localDateTime}`);
  let dateTime = localDateTime.toLocaleString("de-DE", { hour12: false });

  console.log(`DATE2: ${dateTime}`);
  // Сохраняем в массив
  notificationsState.push({ id, title, text, dateTime, type });

  // Создаем DOM-элемент
  const notificationItem = document.createElement("div");
  notificationItem.className = `notification notification-${type}`;
  notificationItem.innerHTML = `
    <div class="notification-icon">
      <span class="material-symbols-rounded">${getIcon(type)}</span>
    </div>
    <div class="notification-data">
      <div class="notification-title">${title}</div>
      <div class="notification-text">${text}</div> 
      <div class="notification-time">${dateTime}</div> 
    </div>
    <span class="material-symbols-rounded notification-close">close</span>
  `;

  // Обработчик удаления
  notificationItem
    .querySelector(".notification-close")
    .addEventListener("click", () => {
      removeNotification(id, notificationItem);
    });

  return notificationItem;
};

// Обработка формы
orderForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  await createOrder();

  // Очистка формы
  orderForm.reset();

  // Показ кнопок
  actionButtons.classList.remove("buttons-hidden");

  // Добавление уведомления
  const notification = constructNotification(
    "Заказ создан",
    "Ожидайте дальнейшей информации",
    "success"
  );
  notificationsContainer.prepend(notification);
});

// Обработка статусных кнопок
const handleButtonClick = (title, text, type) => {
  const notification = constructNotification(title, text, type);
  notificationsContainer.prepend(notification);
};

document
  .getElementById("buttonPaid")
  .addEventListener("click", () =>
    handleButtonClick(
      "Заказ оплачен",
      "Платеж подтвержден, готовим к сборке",
      "info"
    )
  );

document
  .getElementById("buttonSent")
  .addEventListener("click", () =>
    handleButtonClick("Заказ отправлен", "Курьер уже в пути к вам", "info")
  );

document
  .getElementById("buttonGet")
  .addEventListener("click", () =>
    handleButtonClick("Заказ получен", "Спасибо, что выбрали нас!", "success")
  );

document
  .getElementById("buttonCancel")
  .addEventListener("click", () =>
    handleButtonClick(
      "Отмена заказа",
      "Заказ был отменен пользователем",
      "error"
    )
  );

document
  .getElementById("buttonError")
  .addEventListener("click", () =>
    handleButtonClick("Ошибка обработки", "Произошел технический сбой", "error")
  );
