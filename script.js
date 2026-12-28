// Global variables
const canteenName = "Campus Canteen";
const gstRate = 0.05;
let cart = [];

// 1. Variables and Scope
function showVariables() {
    var food = "Biryani";
    let quantity = 2;
    const price = 150;

    function bill() {
        let total = price * quantity; // function scope
        console.log("Global:", canteenName);
        console.log("var:", food);
        console.log("let:", quantity);
        console.log("const:", price);
        console.log("Function scope:", total);

        if (true) {
            let discount = 20; // block scope
            console.log("Block scope:", discount);
        }

        function innerBill() {
            console.log("Lexical scope:", total);
        }
        innerBill();
    }

    bill();
    document.getElementById("variableResult").textContent =
        "Examples of var, let, const and all four scopes are printed in the Console.";
}

// 2. Functions
function calculateTotal(price, quantity) {
    return price * quantity;
}

const calculateGST = function(amount) {
    return amount * gstRate;
};

const calculateDiscount = amount => amount * 0.10;

function functionDeclarationDemo() {
    document.getElementById("functionResult").textContent =
        "Function declaration: 100 x 2 = ₹" + calculateTotal(100, 2);
}

function functionExpressionDemo() {
    document.getElementById("functionResult").textContent =
        "Function expression: GST on ₹500 = ₹" + calculateGST(500);
}

function arrowFunctionDemo() {
    document.getElementById("functionResult").textContent =
        "Arrow function: 10% discount on ₹500 = ₹" + calculateDiscount(500);
}

document.getElementById("anonymousButton").addEventListener("click", function() {
    document.getElementById("functionResult").textContent =
        "Anonymous function executed after button click.";
});

function showIIFE() {
    (function() {
        document.getElementById("functionResult").textContent =
            "IIFE runs immediately when it is called.";
    })();
}

function welcome() {
    document.getElementById("functionResult").textContent =
        "Welcome to " + canteenName;
}

// 3. Events
const mouseText = document.getElementById("mouseText");

mouseText.addEventListener("mouseover", function() {
    mouseText.style.background = "#dcebdc";
});
mouseText.addEventListener("mouseout", function() {
    mouseText.style.background = "#eee";
});
mouseText.addEventListener("dblclick", function() {
    document.getElementById("eventResult").textContent = "Double-click event occurred.";
});

document.getElementById("searchBox").addEventListener("input", function() {
    document.getElementById("eventResult").textContent = "You typed: " + this.value;
});

document.addEventListener("keydown", function(event) {
    document.getElementById("eventResult").textContent = "Key pressed: " + event.key;
});

const mouseDownButton = document.getElementById("mouseDownButton");
mouseDownButton.addEventListener("mousedown", function() {
    mouseDownButton.textContent = "Mouse is pressed";
});
mouseDownButton.addEventListener("mouseup", function() {
    mouseDownButton.textContent = "Press and release this button";
});

document.getElementById("nameField").addEventListener("focus", function() {
    document.getElementById("formResult").textContent = "Input field focused.";
});
document.getElementById("nameField").addEventListener("blur", function() {
    document.getElementById("formResult").textContent = "Input field lost focus.";
});

window.addEventListener("resize", function() {
    console.log("Window resized");
});

// 4. Event handling and event triggers
function inlineExample() {
    document.getElementById("triggerResult").textContent = "Inline onclick event executed.";
}

document.getElementById("domButton").onclick = function() {
    document.getElementById("triggerResult").textContent = "DOM event property executed.";
};

function listenerExample() {
    document.getElementById("triggerResult").textContent = "addEventListener() executed.";
}
document.getElementById("listenerButton").addEventListener("click", listenerExample);

function removeExample() {
    document.getElementById("listenerButton").removeEventListener("click", listenerExample);
    document.getElementById("triggerResult").textContent = "Event listener removed.";
}

function autoClick() {
    document.getElementById("autoTarget").click();
}

function dispatchCartEvent() {
    const event = new Event("cartUpdated");
    document.dispatchEvent(event);
}

document.addEventListener("cartUpdated", function() {
    document.getElementById("triggerResult").textContent = "dispatchEvent(): cartUpdated event received.";
});

function createOrderEvent() {
    const event = new CustomEvent("orderPlaced", {
        detail: { status: "Order event created" }
    });
    document.dispatchEvent(event);
}

document.addEventListener("orderPlaced", function(event) {
    document.getElementById("triggerResult").textContent = event.detail.status;
});

// 5. Popup boxes
function showAlert() {
    alert("Welcome to Campus Canteen!");
}

function showConfirm() {
    let answer = confirm("Do you want to continue?");
    document.getElementById("popupResult").textContent =
        answer ? "You selected OK." : "You selected Cancel.";
}

function showPrompt() {
    let name = prompt("Enter your name:");
    if (name !== null && name !== "") {
        document.getElementById("popupResult").textContent = "Welcome, " + name;
    }
}

// 6. Shopping cart
function addFood(name, price) {
    let item = cart.find(function(food) {
        return food.name === name;
    });

    if (item) {
        item.quantity++;
    } else {
        cart.push({ name: name, price: price, quantity: 1 });
    }

    showCart();
}

function changeQuantity(index, amount) {
    cart[index].quantity += amount;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    showCart();
}

function removeFood(index) {
    cart.splice(index, 1);
    showCart();
}

function showCart() {
    let output = "";
    let total = 0;

    cart.forEach(function(item, index) {
        let subtotal = item.price * item.quantity;
        total += subtotal;
        output += "<p>" + item.name + " | ₹" + item.price +
            " | Quantity: <button onclick='changeQuantity(" + index + ", -1)'>-</button>" +
            item.quantity +
            "<button onclick='changeQuantity(" + index + ", 1)'>+</button>" +
            " | Subtotal: ₹" + subtotal +
            " <button onclick='removeFood(" + index + ")'>Remove</button></p>";
    });

    document.getElementById("cart").innerHTML = output || "Your cart is empty.";

    let gst = calculateGST(total);
    let discount = calculateDiscount(total);
    let finalAmount = total + gst - discount;

    // Display bill details
    document.getElementById("bill").innerHTML =
        "Total: ₹" + total.toFixed(2) +
        " | GST (5%): ₹" + gst.toFixed(2) +
        " | Discount (10%): ₹" + discount.toFixed(2) +
        " | Final Bill: <span id='animatedTotal'>₹0.00</span>";

    // Animate final bill using CountUp.js
    const counter = new countUp.CountUp(
        "animatedTotal",
       finalAmount,
           {
             startVal: 0,
             decimalPlaces: 2,
             prefix: "₹"
            }
    );

    if (!counter.error) {
        counter.start();
    } else {
        console.error(counter.error);
    }
    
}

function placeOrder() {
    if (cart.length === 0) {
        alert("Please add an item to the cart.");
        return;
    }

    if (confirm("Do you want to place the order?")) {
        let customer = prompt("Enter your name:");
        if (customer !== null && customer.trim() !== "") {
            alert("Order placed successfully. Thank you, " + customer + "!");
            cart = [];
            showCart();
        }
    }
}

// IIFE: runs automatically when the page loads
(function() {
    console.log(canteenName + " application started.");
})();
// 7. GSAP Animation

gsap.from("header h1", {
    duration: 1.5,
    y: -50,
    opacity: 0
});

gsap.from("nav a", {
    duration: 1,
    y: 20,
    opacity: 0,
    stagger: 0.2
});

gsap.from("button", {
    duration: 1,
    opacity: 0,
    stagger: 0.05
});


// 8. AOS Animation

AOS.init({
    duration: 800,
    once: true
});