// Screen par output append karne ke liye helper variable
var panel = document.getElementById("output-panel");
var report = "";

function displayResult(title, content) {
    report += "=== " + title + " ===\n" + content + "\n\n";
    panel.innerText = report;
}

// ==========================================
// QUESTION 1 SOLUTIONS
// ==========================================

// i. Get element of id “main-content” and assign them in a variable.
var mainContent = document.getElementById("main-content");

// ii. Display all child elements of “main-content” element.
var children = mainContent.children; // HTMLCollection array
var childrenDetails = "";
for (var i = 0; i < children.length; i++) {
    childrenDetails += "Child " + i + ": " + children[i].tagName + " -> " + children[i].innerText + "\n";
}
displayResult("Q1 (ii): All child elements of main-content", childrenDetails.trim());

// iii. Get all elements of class “render” and show their innerHTML in browser.
var renderElements = document.getElementsByClassName("render");
var renderHTMLContents = "";
for (var j = 0; j < renderElements.length; j++) {
    renderHTMLContents += "Index " + j + " innerHTML: " + renderElements[j].innerHTML + "\n";
}
displayResult("Q1 (iii): Elements of class 'render' innerHTML", renderHTMLContents.trim());

// iv. Fill input value whose element id first-name using javascript.
document.getElementById("first-name").value = "Alex";

// v. Repeat part iv for id ”last-name” and “email”.
document.getElementById("last-name").value = "Bank";
document.getElementById("email").value = "alexbank@example.com";
displayResult("Q1 (iv & v): Input Updates", "Form text field values populated via DOM values.");


// ==========================================
// QUESTION 2 SOLUTIONS (Removing Junks Automatically)
// ==========================================

// i. What is node type of element having id “form-content”.
var formContent = document.getElementById("form-content");
displayResult("Q2 (i): Node type of form-content", "Node Type: " + formContent.nodeType + " (Element Node)");

// ii. Show node type of element having id “lastName” and its child node.
var lastNameElement = document.getElementById("lastName");
var lastNameChild = lastNameElement.childNodes[0]; // Iska text component node
displayResult(
    "Q2 (ii): Node types of lastName and its child",
    "lastName Element Node Type: " + lastNameElement.nodeType + " (Element Node)\n" +
    "lastName Child Node Type: " + lastNameChild.nodeType + " (Text Node)"
);

// iii. Update child node of element having id “lastName”.
lastNameElement.childNodes[0].nodeValue = "Last Name: Updated Bank";
displayResult("Q2 (iii): Update child node of lastName", "Child node string value shifted inside the DOM dynamically.");

// iv. Get First and last child of id “main-content”.
var firstChild = mainContent.firstElementChild; // removes text junk automatically
var lastChild = mainContent.lastElementChild;   // removes text junk automatically
displayResult(
    "Q2 (iv): First & Last child of main-content",
    "First Child element: " + firstChild.tagName + " (" + firstChild.innerText + ")\n" +
    "Last Child element: " + lastChild.tagName + " (" + lastChild.innerText + ")"
);

// v. Get next and previous siblings of id “lastName”.
var nextSib = lastNameElement.nextElementSibling;
var prevSib = lastNameElement.previousElementSibling;
displayResult(
    "Q2 (v): Siblings of lastName",
    "Previous Sibling: " + (prevSib ? prevSib.tagName + " (" + prevSib.innerText + ")" : "None") + "\n" +
    "Next Sibling: " + (nextSib ? nextSib.tagName + " (" + nextSib.innerText + ")" : "None")
);

// vi. Get parent node and node type of element having id “email”.
var emailElement = document.getElementById("email");
var emailParent = emailElement.parentNode;
displayResult(
    "Q2 (vi): Parent Node & Node Type of element id 'email'",
    "Parent Tag Name: " + emailParent.tagName + " | Parent Element ID: " + emailParent.id + "\n" +
    "Email Element Node Type: " + emailElement.nodeType + " (Element Node)"
);