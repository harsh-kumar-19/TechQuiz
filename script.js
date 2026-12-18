const quotes = [
    
    {
        text: "The best way to predict the future is to create it. ",
    author: "Peter Drucker"},
    {
        text: "Success is not final, failure is not fatal: It is the courage to continue that counts.",
    author: "Winston Churchill"},
    {
        text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"},
    {
        text: "Don't watch the clock; do what it does. Keep going.",
    author: "Sam Levenson"},
    {
        text: "It does not matter how slowly you go, as long as you do not stop.",
    author: "Confucius"},
    {
        text: "Opportunities don't happen, you create them.",
    author: "Chris Grosser"},
    {
        text: "You miss 100% of the shots you don’t take.",
    author: "Wayne Gretzky"},
    {
        text: "In the middle of every difficulty lies opportunity.",
    author: "Albert Einstein"},
    {
        text: "What lies behind us and what lies before us are tiny matters compared to what lies within us.",
    author: "Ralph Waldo Emerson"},
    {
        text: "The harder you work for something, the greater you'll feel when you achieve it.",
    author: "Anonymous"},
    {
        text: "Success is not how high you have climbed, but how you make a positive difference to the world.",
    author: "Roy T. Bennett"},
    {
        text: "Dream big and dare to fail.",
    author: "Norman Vaughan"},
    {
        text: "Don’t let yesterday take up too much of today.",
    author: "Will Rogers"},
    {
        text: "The future belongs to those who believe in the beauty of their dreams.",
    author: "Eleanor Roosevelt"},
    {
        text: "It always seems impossible until it's done.",
    author: "Nelson Mandela"},
    {
        text: "The way to get started is to quit talking and begin doing.",
    author: "Walt Disney"},
    {
        text: "Success usually comes to those who are too busy to be looking for it.",
    author: "Henry David Thoreau"},
    {
        text: "It’s not whether you get knocked down, it’s whether you get up.",
    author: "Vince Lombardi"},
    {
        text: "Your time is limited, so don’t waste it living someone else’s life.",
    author: "Steve Jobs"},
    {
        text: "Everything you’ve ever wanted is on the other side of fear.",
    author: " George Addair"},
  ];



let currentUser = null;

const SESSION_KEY = "techquiz_current_user";

/* ================= AUTH ================= */

function openDashboard(user) {

    currentUser = user;

    authSection.classList.add("hidden");
    mainApp.classList.remove("hidden");
    navContainer.classList.remove("hidden");

    updateLeaderboard();
    initCategories();
    loadHistory();
    updateStats();
}

/* ================= REGISTER ================= */

function register() {

    let u = document.getElementById("username").value.trim();
    let p = document.getElementById("password").value.trim();

    if (!u || !p) {
        alert("Please enter username and password");
        return;
    }

    if (u.length < 4 || u.length > 10) {
        alert("Username must be between 4 and 10 characters");
        return;
    }

    if (p.length < 6 || p.length > 12) {
        alert("Password must be between 6 and 12 characters");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (users.find(x => x.u === u)) {
        alert("User already exists. Please login.");
        return;
    }

    let newUser = {
        u: u,
        p: p,
        history: []
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    // Save login session
    localStorage.setItem(SESSION_KEY, u);

    openDashboard(newUser);
}

/* ================= LOGIN ================= */

function login() {

    let u = document.getElementById("username").value.trim();
    let p = document.getElementById("password").value.trim();

    if (u.length < 4 || u.length > 10) {
        alert("Username must be between 4 and 10 characters");
        return;
    }

    if (p.length < 6 || p.length > 12) {
        alert("Password must be between 6 and 12 characters");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(x => x.u === u && x.p === p);

    if (!user) {
        alert("Invalid credentials. Register first if new user.");
        return;
    }

    // Save login session
    localStorage.setItem(SESSION_KEY, user.u);

    openDashboard(user);
}

/* ================= RESTORE SESSION ================= */

function restoreSession() {

    let savedUsername = localStorage.getItem(SESSION_KEY);

    if (!savedUsername) {
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(x => x.u === savedUsername);

    if (user) {
        openDashboard(user);
    } else {
        localStorage.removeItem(SESSION_KEY);
    }
}

/* ================= LOGOUT ================= */

function logout() {

    localStorage.removeItem(SESSION_KEY);

    currentUser = null;

    location.reload();
}

const togglePassword = document.getElementById("togglePassword");
const password = document.getElementById("password");

togglePassword.addEventListener("click", function () {
    if(password.type === "password"){
        password.type = "text";
        this.textContent = "Hide";
    } else {
        password.type = "password";
        this.textContent = "Show";
    }
});

/* ================= QUESTION BANK ================= */

const questionBank = {


HTML:[

{q:"Which tag defines the root of HTML document?",o:["<html>","<head>","<body>","<root>"],a:0},
{q:"Which tag is used for largest heading?",o:["<h6>","<head>","<h1>","<title>"],a:2},
{q:"Correct HTML tag for paragraph?",o:["<para>","<pg>","<p>","<pr>"],a:2},
{q:"Which attribute specifies image source?",o:["href","link","url","src"],a:3},
{q:"HTML stands for?",o:["High Text Markup Language","HyperText Making Language","None","HyperText Markup Language"],a:3},

{q:"Tag used to create hyperlink?",o:["<link>","<a>","<href>","<url>"],a:1},
{q:"Which tag creates unordered list?",o:["<ol>","<li>","<ul>","<list>"],a:2},
{q:"Which tag creates ordered list?",o:["<ul>","<ol>","<li>","<dl>"],a:1},
{q:"List item tag is?",o:["<ul>","<li>","<ol>","<item>"],a:1},
{q:"Tag for inserting line break?",o:["<lb>","<break>","<nl>","<br>"],a:3},

{q:"Tag for horizontal rule?",o:["<line>","<rule>","<hr>","<br>"],a:2},
{q:"Which tag makes text bold?",o:["<bold>","<b>","<it>","<em>"],a:1},
{q:"Which tag makes text italic?",o:["<italic>","<it>","<em>","<i>"],a:3},
{q:"HTML comment syntax?",o:["// //","/* */","<! !>","<!-- -->"],a:3},
{q:"Tag to define table row?",o:["<td>","<tr>","<th>","<row>"],a:1},

{q:"Tag to define table data cell?",o:["<tr>","<td>","<th>","<cell>"],a:1},
{q:"Tag to define table header cell?",o:["<td>","<th>","<tr>","<head>"],a:1},
{q:"Tag used to create a form?",o:["<input>","<submit>","<form>","<data>"],a:2},
{q:"Attribute used to link CSS file?",o:["type=\"css\"","src=\"style\"","href only","rel=\"stylesheet\""],a:3},
{q:"Which tag defines document title?",o:["<head>","<header>","<title>","<h1>"],a:2},

{q:"<head> tag contains?",o:["Visible content","Images","Links","Meta info"],a:3},
{q:"Tag for inline frame?",o:["<frame>","<iframe>","<embed>","<inline>"],a:1},
{q:"Attribute that opens link in new tab?",o:["href=\"new\"","open=\"tab\"","link=\"new\"","target=\"_blank\""],a:3},
{q:"Tag used for dropdown list?",o:["<dropdown>","<option>","<select>","<list>"],a:2},
{q:"Tag for multiline text input?",o:["<input>","<text>","<textarea>","<multiline>"],a:2},

{q:"Correct tag for inserting image?",o:["<image>","<img>","<pic>","<src>"],a:1},
{q:"HTML tag for defining metadata?",o:["<data>","<info>","<head>","<meta>"],a:3},
{q:"Which input type creates checkbox?",o:["check","tick","select","checkbox"],a:3},
{q:"Which input type creates radio button?",o:["button","radio","select","check"],a:1},
{q:"Tag for defining navigation links?",o:["<navigation>","<menu>","<nav>","<links>"],a:2},

{q:"Tag for defining footer?",o:["<bottom>","<footer>","<foot>","<end>"],a:1},
{q:"Tag for defining header section?",o:["<head>","<header>","<top>","<h1>"],a:1},
{q:"Tag for defining main content?",o:["<body>","<main>","<content>","<section>"],a:1},
{q:"Tag for defining article?",o:["<section>","<div>","<article>","<content>"],a:2},
{q:"Tag for defining aside content?",o:["<side>","<aside>","<panel>","<extra>"],a:1},

{q:"Tag for defining section?",o:["<div>","<article>","<section>","<part>"],a:2},
{q:"Tag to define span of text inline?",o:["<div>","<span>","<inline>","<text>"],a:1},
{q:"Tag for block-level division?",o:["<span>","<block>","<div>","<section>"],a:2},
{q:"Which tag embeds video in HTML5?",o:["<media>","<embed>","<movie>","<video>"],a:3},
{q:"Which tag embeds audio in HTML5?",o:["<sound>","<audio>","<media>","<music>"],a:1},

{q:"Tag for preformatted text?",o:["<format>","<pre>","<code>","<text>"],a:1},
{q:"Tag for displaying code?",o:["<pre>","<code>","<script>","<kbd>"],a:1},
{q:"Tag for subscript text?",o:["<sup>","<sub>","<small>","<low>"],a:1},
{q:"Tag for superscript text?",o:["<sub>","<high>","<sup>","<up>"],a:2},
{q:"Tag for definition list?",o:["<ul>","<ol>","<dl>","<list>"],a:2},

{q:"Tag for term in definition list?",o:["<dd>","<dt>","<dl>","<term>"],a:1},
{q:"Tag for description in definition list?",o:["<dt>","<dd>","<dl>","<desc>"],a:1},
{q:"DOCTYPE declaration in HTML5?",o:["<DOCTYPE>","<!HTML>","<!DOCTYPE html>","<html5>"],a:2},
{q:"Tag used to link external JavaScript?",o:["<js>","<javascript>","<link>","<script src>"],a:3},
{q:"Which attribute makes input required?",o:["mandatory","must","validate","required"],a:3},
{q:"Tag for figure caption?",o:["<caption>","<figcaption>","<label>","<desc>"],a:1},
],

CSS:[

{q:"CSS stands for?",o:["Cascading Style Sheets","Colorful Style Sheets","Creative Style Sheets","Computer Style Sheets"],a:0},
{q:"Which property changes text color?",o:["background-color","font-color","color","text-color"],a:2},
{q:"Correct syntax to change background color?",o:["background-color: red;","bgcolor: red;","color-background: red;","bg: red;"],a:0},
{q:"Which property sets font size?",o:["text-size","font-size","size","font-style"],a:1},
{q:"CSS is used for?",o:["Structure","Styling","Logic","Database"],a:1},

{q:"Which selector selects element by id?",o:[".name","#name","*name","@name"],a:1},
{q:"Which selector selects element by class?",o:["#name",".name","@name","*name"],a:1},
{q:"Universal selector in CSS?",o:["#","@","*","."],a:2},
{q:"Correct way to add inline CSS?",o:["style attribute","class attribute","id attribute","link tag"],a:0},
{q:"Tag used to link external CSS?",o:["<style>","<css>","<link>","<script>"],a:2},

{q:"Which property controls font weight?",o:["font-style","text-weight","font-weight","font-bold"],a:2},
{q:"Value for bold font weight?",o:["bold","heavy","thick","strong"],a:0},
{q:"Which property adds space inside element border?",o:["margin","spacing","padding","border"],a:2},
{q:"Which property adds space outside element border?",o:["padding","margin","spacing","gap"],a:1},
{q:"CSS box model outer-most layer?",o:["Padding","Border","Content","Margin"],a:3},

{q:"Property to make text uppercase?",o:["text-transform: uppercase","font-case: upper","text-case: caps","text-style: upper"],a:0},
{q:"Which property sets element width?",o:["size","height","width","length"],a:2},
{q:"display: none does what?",o:["Hides but keeps space","Removes element completely","Makes transparent","Collapses"],a:1},
{q:"visibility: hidden does what?",o:["Removes element","Hides but keeps space","Deletes","None of these"],a:1},
{q:"Property to control transparency?",o:["visibility","display","opacity","transparency"],a:2},

{q:"Which value of position removes element from normal flow?",o:["relative","static","absolute","fixed vs absolute both"],a:2},
{q:"position: fixed is relative to?",o:["Parent element","Body","Viewport","Document"],a:2},
{q:"position: relative is relative to?",o:["Viewport","Its normal position","Parent","Body"],a:1},
{q:"z-index controls?",o:["Width","Stacking order","Opacity","Position"],a:1},
{q:"Which property creates flexbox?",o:["display: block","display: flex","display: grid","display: inline"],a:1},

{q:"flex-direction: column arranges items?",o:["Horizontally","Diagonally","Vertically","Randomly"],a:2},
{q:"justify-content aligns items along?",o:["Cross axis","Main axis","Both axes","Z axis"],a:1},
{q:"align-items aligns items along?",o:["Main axis","Z axis","Cross axis","Neither"],a:2},
{q:"Which property creates CSS grid?",o:["display: flex","display: block","display: grid","display: table"],a:2},
{q:"Property to define grid columns?",o:["grid-rows","columns","grid-template-columns","grid-cols"],a:2},

{q:"Shorthand for all four margins equal?",o:["margin: 10px 10px 10px 10px","margin: 10px","margin: all 10px","margin: equal 10px"],a:1},
{q:"border-radius property does?",o:["Adds border","Rounds corners","Sets border color","Sets border width"],a:1},
{q:"Which property sets background image?",o:["background-src","image","background-image","bg-image"],a:2},
{q:"background-size: cover does?",o:["Tiles image","Stretches to cover area","Shrinks image","Centers image"],a:1},
{q:"Property to prevent text wrapping?",o:["text-overflow","white-space: nowrap","overflow: hidden","word-break"],a:1},

{q:"CSS specificity: which has highest priority?",o:["Class","Element","Inline style","ID"],a:2},
{q:"!important in CSS does?",o:["Adds comment","Overrides all other styles","Deletes style","Marks required"],a:1},
{q:"Which unit is relative to root font size?",o:["px","em","rem","vh"],a:2},
{q:"em unit is relative to?",o:["Root font size","Viewport","Parent font size","Screen"],a:2},
{q:"vh unit stands for?",o:["Variable height","Viewport height","Vertical height","View height"],a:1},

{q:"Which pseudo-class targets hovered element?",o:[":focus",":active",":hover",":visited"],a:2},
{q:"Which pseudo-class targets clicked element?",o:[":hover",":focus",":visited",":active"],a:3},
{q:":nth-child(2) selects?",o:["First child","Third child","Second child","Last child"],a:2},
{q:"::before pseudo-element does?",o:["Selects first child","Inserts content before element","Adds margin","Targets parent"],a:1},
{q:"CSS transition property is used for?",o:["Animation keyframes","Smooth property changes","Grid layout","Flexbox"],a:1},

{q:"Which property defines animation name?",o:["animation-style","transition-name","animation-name","keyframe-name"],a:2},
{q:"@media rule is used for?",o:["Importing fonts","Responsive design","Adding variables","Comments"],a:1},
{q:"CSS variable syntax?",o:["$primary","@primary","--primary","var-primary"],a:2},
{q:"How to use CSS variable?",o:["$(--color)","@var(color)","var(--color)","use(--color)"],a:2},
{q:"overflow: hidden does?",o:["Deletes content","Shows scrollbar","Clips overflowing content","Adds padding"],a:2},
],

JavaScript:[

{q:"JavaScript is which type of language?",o:["Compiled","Statically typed","Interpreted","Assembly"],a:2},
{q:"Which keyword declares a variable in ES6?",o:["var","let","const","Both let and const"],a:3},
{q:"typeof null returns?",o:["null","undefined","object","string"],a:2},
{q:"Which symbol is used for single line comment?",o:["<!-- -->","/* */","//","#"],a:2},
{q:"JavaScript runs on which engine in Chrome?",o:["SpiderMonkey","Chakra","V8","Nitro"],a:2},

{q:"Which method converts JSON string to object?",o:["JSON.stringify()","JSON.convert()","JSON.parse()","JSON.object()"],a:2},
{q:"Which method converts object to JSON string?",o:["JSON.parse()","JSON.stringify()","JSON.format()","JSON.encode()"],a:1},
{q:"console.log() is used for?",o:["Styling","Printing output","Creating variables","Loops"],a:1},
{q:"Which operator checks value and type both?",o:["==","=","===","!=="],a:2},
{q:"typeof 'hello' returns?",o:["string","text","char","object"],a:0},

{q:"How to declare a function in JS?",o:["func myFunc()","function myFunc()","def myFunc()","void myFunc()"],a:1},
{q:"Arrow function syntax?",o:["function =>()","() => {}","=> function()","func => {}"],a:1},
{q:"Which method adds element at end of array?",o:["push()","pop()","shift()","unshift()"],a:0},
{q:"Which method removes last element of array?",o:["push()","shift()","pop()","splice()"],a:2},
{q:"Which method removes first element of array?",o:["pop()","shift()","unshift()","splice()"],a:1},

{q:"Which method adds element at start of array?",o:["push()","pop()","unshift()","shift()"],a:2},
{q:"Array length property returns?",o:["Last index","Number of elements","First element","Undefined"],a:1},
{q:"Which method joins array elements into string?",o:["split()","join()","concat()","toString()"],a:1},
{q:"Which method splits string into array?",o:["join()","split()","slice()","trim()"],a:1},
{q:"Which method finds index of element in array?",o:["findIndex()","search()","indexOf()","locate()"],a:2},

{q:"undefined means?",o:["Variable is null","Variable declared but no value","Variable deleted","Error"],a:1},
{q:"null means?",o:["No value assigned","Variable not declared","Zero","Undefined"],a:0},
{q:"NaN stands for?",o:["Not a Null","Not a Number","Null and None","New and Null"],a:1},
{q:"isNaN('hello') returns?",o:["false","null","undefined","true"],a:3},
{q:"Which loop runs at least once?",o:["for","while","do...while","forEach"],a:2},

{q:"Which keyword exits a loop?",o:["exit","return","continue","break"],a:3},
{q:"Which keyword skips current iteration?",o:["break","skip","continue","return"],a:2},
{q:"Ternary operator syntax?",o:["if ? else","condition ? true : false","condition : true ? false","? condition : else"],a:1},
{q:"typeof undefined returns?",o:["null","object","undefined","string"],a:2},
{q:"Which method checks if value is array?",o:["isArray()","typeof()","checkArray()","Array.isArray()"],a:3},

{q:"Spread operator in JS is?",o:["**","...","::",">>"],a:1},
{q:"Rest parameter collects?",o:["First argument","Remaining arguments","All objects","Named args"],a:1},
{q:"Destructuring is used to?",o:["Delete variables","Loop arrays","Extract values from array/object","Create functions"],a:2},
{q:"Which method returns new array after transformation?",o:["filter()","forEach()","map()","reduce()"],a:2},
{q:"Which method filters array based on condition?",o:["map()","find()","filter()","some()"],a:2},

{q:"Which method returns first matching element?",o:["filter()","find()","findIndex()","some()"],a:1},
{q:"reduce() is used to?",o:["Filter elements","Find element","Accumulate values","Map values"],a:2},
{q:"Promise is used for?",o:["Loops","Synchronous code","Asynchronous operations","Styling"],a:2},
{q:"async/await is used for?",o:["CSS styling","Handling promises cleanly","Creating classes","Array methods"],a:1},
{q:"Which keyword is used inside async function?",o:["async","promise","then","await"],a:3},

{q:"Event listener method?",o:["addEvent()","listenEvent()","addEventListener()","onEvent()"],a:2},
{q:"preventDefault() does?",o:["Stops event bubbling","Removes element","Stops default browser behavior","Deletes listener"],a:2},
{q:"stopPropagation() does?",o:["Stops default action","Stops event from bubbling up","Deletes event","Prevents rendering"],a:1},
{q:"Which method selects element by ID in DOM?",o:["querySelector()","getElement()","getElementById()","selectById()"],a:2},
{q:"querySelector() selects?",o:["Only IDs","Only classes","First matching element","All matching elements"],a:2},

{q:"querySelectorAll() returns?",o:["Single element","Array","NodeList","Object"],a:2},
{q:"localStorage stores data?",o:["Until tab closes","Until session ends","Permanently until cleared","For 1 hour"],a:2},
{q:"sessionStorage stores data?",o:["Permanently","Until session/tab closes","For 24 hours","Until cleared"],a:1},
{q:"Which method removes item from localStorage?",o:["delete()","clear()","removeItem()","pop()"],a:2},
{q:"Hoisting in JS means?",o:["Moving code to bottom","Declarations moved to top","Copying variables","Deleting functions"],a:1},
{q:"Closure in JS means?",o:["Closed loop","Function with access to outer scope variables","Class method","Arrow function"],a:1},
],

"C++ Language":[
    {q:"C++ was developed by?",o:["Dennis Ritchie","James Gosling","Bjarne Stroustrup","Guido van Rossum"],a:2},
{q:"C++ is which type of language?",o:["Procedural only","Object Oriented only","Both Procedural and OOP","Functional"],a:2},
{q:"Extension of C++ file?",o:[".c",".cpp",".java",".py"],a:1},
{q:"Which header file is used for input/output in C++?",o:["<stdio.h>","<iostream>","<conio.h>","<stdlib.h>"],a:1},
{q:"cout is used for?",o:["Input","Output","Both","None"],a:1},

{q:"cin is used for?",o:["Output","Input","Loop","Function"],a:1},
{q:"Which operator is used with cout?",o:[">>","<<","->","::"],a:1},
{q:"Which operator is used with cin?",o:["<<",">>","->","::"],a:1},
{q:"Correct way to start main function?",o:["void main()","int main()","main()","start main()"],a:1},
{q:"Which symbol ends a statement in C++?",o:[".",":",";","!"],a:2},

{q:"OOP stands for?",o:["Object Oriented Programming","Outer Object Process","Open Object Programming","None"],a:0},
{q:"How many pillars of OOP?",o:["2","3","4","5"],a:2},
{q:"Four pillars of OOP are?",o:["Class,Object,Loop,Array","Encapsulation,Abstraction,Inheritance,Polymorphism","Function,Class,Object,Array","None"],a:1},
{q:"Class is a?",o:["Object","Blueprint of object","Variable","Function"],a:1},
{q:"Object is a?",o:["Blueprint","Instance of class","Function","Loop"],a:1},

{q:"Which keyword defines a class in C++?",o:["object","struct","class","define"],a:2},
{q:"Default access specifier of class members?",o:["public","protected","private","none"],a:2},
{q:"Which access specifier allows access everywhere?",o:["private","protected","public","friend"],a:2},
{q:"Which access specifier restricts access outside class?",o:["public","private","protected","static"],a:1},
{q:"Constructor is used for?",o:["Destroying object","Initializing object","Copying object","None"],a:1},

{q:"Destructor is used for?",o:["Creating object","Initializing","Releasing resources when object destroyed","Copying"],a:2},
{q:"Constructor name must be?",o:["Any name","Same as class","Different from class","Lowercase only"],a:1},
{q:"Destructor is represented by?",o:["~ClassName()","!ClassName()","*ClassName()","@ClassName()"],a:0},
{q:"Can constructor be overloaded?",o:["No","Yes","Sometimes","Depends"],a:1},
{q:"Copy constructor takes parameter as?",o:["Value","Pointer","Reference","Array"],a:2},

{q:"Encapsulation means?",o:["Hiding implementation details","Multiple inheritance","Function overloading","Template usage"],a:0},
{q:"Abstraction means?",o:["Showing all details","Hiding complex implementation, showing only essential","Inheriting class","Overloading"],a:1},
{q:"Inheritance means?",o:["Creating new class from scratch","Deriving new class from existing class","Overloading functions","Hiding data"],a:1},
{q:"Polymorphism means?",o:["One class one form","One name many forms","Multiple classes","Multiple objects"],a:1},
{q:"Which keyword is used for inheritance?",o:["extend","inherits","implements","public/private/protected with :"],a:3},

{q:"Syntax for inheritance in C++?",o:["class B extends A","class B : public A","class B inherits A","class B implements A"],a:1},
{q:"Types of inheritance in C++?",o:["2","3","5","7"],a:2},
{q:"Multiple inheritance means?",o:["One class one parent","One class multiple parents","Multiple objects","None"],a:1},
{q:"Which problem occurs in multiple inheritance?",o:["Dangling pointer","Diamond problem","Memory leak","Stack overflow"],a:1},
{q:"Virtual keyword is used for?",o:["Static binding","Dynamic binding/polymorphism","Constructor","Destructor"],a:1},

{q:"Pure virtual function syntax?",o:["virtual void f(){}","virtual void f() = 0;","void virtual f();","pure void f();"],a:1},
{q:"Class with pure virtual function is called?",o:["Base class","Abstract class","Derived class","Friend class"],a:1},
{q:"Function overloading means?",o:["Same name different parameters","Same name same parameters","Different name same parameters","None"],a:0},
{q:"Operator overloading means?",o:["Deleting operators","Redefining operator behavior for user-defined types","Creating new operators","None"],a:1},
{q:"Which keyword is used for operator overloading?",o:["overload","override","operator","virtual"],a:2},

{q:"Runtime polymorphism is achieved by?",o:["Function overloading","Operator overloading","Virtual functions","Templates"],a:2},
{q:"Compile time polymorphism is achieved by?",o:["Virtual functions","Function overloading","Inheritance","Abstraction"],a:1},
{q:"this pointer refers to?",o:["Parent class","Current object","Next object","Base class"],a:1},
{q:"friend function can access?",o:["Only public members","Only private members","All members including private","Static only"],a:2},
{q:"Static member belongs to?",o:["Each object separately","Class itself, shared by all objects","Only derived class","Friend class"],a:1},

{q:"Which keyword prevents class from being inherited?",o:["static","abstract","final","sealed"],a:2},
{q:"new keyword in C++ is used for?",o:["Declaring variable","Dynamic memory allocation","Deleting object","Overloading"],a:1},
{q:"delete keyword in C++ is used for?",o:["Removing file","Freeing dynamically allocated memory","Overloading","Inheritance"],a:1},
{q:"Which concept allows treating derived class object as base class?",o:["Encapsulation","Abstraction","Upcasting","Overloading"],a:2},
{q:"Scope resolution operator in C++ is?",o:["->","::","..","**"],a:1},

{q:"Which concept is used to write generic code?",o:["Inheritance","Polymorphism","Templates","Encapsulation"],a:2},
{q:"STL stands for?",o:["Standard Template Language","Standard Type Library","Standard Template Library","Simple Type Library"],a:2},
{q:"Vector in C++ STL is?",o:["Fixed size array","Dynamic array","Linked list","Stack"],a:1},
{q:"Which STL container follows LIFO?",o:["Queue","Vector","Stack","Map"],a:2},
{q:"Which STL container follows FIFO?",o:["Stack","Queue","Map","Set"],a:1},
],

OS:[
    {q:"OS stands for?",o:["Open System","Operating System","Optical System","Output System"],a:1},
{q:"Main function of OS?",o:["Gaming","Managing hardware and software resources","Designing UI","Writing code"],a:1},
{q:"Which is NOT an operating system?",o:["Windows","Linux","Oracle","MacOS"],a:2},
{q:"Kernel is?",o:["Application software","Core of operating system","User interface","Device driver"],a:1},
{q:"Which type of OS allows multiple users simultaneously?",o:["Single user","Batch","Multi-user","Real time"],a:2},

{q:"Full form of GUI?",o:["General User Interface","Graphical User Interface","Global Unique Interface","None"],a:1},
{q:"CLI stands for?",o:["Command Line Interface","Common Language Interface","Central Logic Input","None"],a:0},
{q:"Which OS is open source?",o:["Windows","MacOS","Linux","iOS"],a:2},
{q:"Process is?",o:["Program on disk","Program in execution","File in memory","None"],a:1},
{q:"Program becomes process when?",o:["Saved to disk","Loaded into memory and executed","Compiled","Deleted"],a:1},

{q:"PCB stands for?",o:["Process Control Board","Process Control Block","Program Control Block","None"],a:1},
{q:"PCB stores?",o:["User data","Process state and related information","Graphics data","Network info"],a:1},
{q:"Which scheduling algorithm gives minimum waiting time?",o:["FCFS","SJF","Round Robin","Priority"],a:1},
{q:"FCFS stands for?",o:["First Come First Serve","Fast CPU First Schedule","First CPU Fast Serve","None"],a:0},
{q:"Round Robin scheduling uses?",o:["Priority","Time quantum","Memory size","Process size"],a:1},

{q:"Starvation occurs when?",o:["CPU is idle","Low priority process waits indefinitely","Memory is full","Disk is full"],a:1},
{q:"Aging is used to solve?",o:["Deadlock","Memory leak","Starvation","Thrashing"],a:2},
{q:"Context switching means?",o:["Switching users","Saving and loading process state when CPU switches","Changing memory","None"],a:1},
{q:"Thread is?",o:["Heavy process","Lightweight process","Program on disk","None"],a:1},
{q:"Multithreading means?",o:["Multiple CPUs","Multiple processes","Multiple threads in single process","Multiple users"],a:2},

{q:"Deadlock occurs when?",o:["CPU is fast","Processes wait for each other's resources indefinitely","Memory is large","Disk is full"],a:1},
{q:"How many conditions for deadlock?",o:["2","3","4","5"],a:2},
{q:"Four conditions for deadlock are?",o:["Mutual Exclusion,Hold&Wait,No Preemption,Circular Wait","Lock,Wait,Run,Stop","None of these","Block,Wait,Hold,Release"],a:0},
{q:"Banker's algorithm is used for?",o:["Memory management","Deadlock avoidance","CPU scheduling","Disk scheduling"],a:1},
{q:"Which is deadlock prevention method?",o:["Aging","Banker's algorithm","Denying circular wait","Paging"],a:2},

{q:"RAM stands for?",o:["Read Access Memory","Random Access Memory","Read And Memory","None"],a:1},
{q:"RAM is which type of memory?",o:["Secondary","Permanent","Primary volatile","ROM"],a:2},
{q:"Virtual memory allows?",o:["Running programs larger than physical RAM","Faster CPU","More users","Faster disk"],a:0},
{q:"Paging is used for?",o:["CPU scheduling","Memory management without contiguous allocation","Deadlock handling","Disk management"],a:1},
{q:"Page fault occurs when?",o:["CPU crashes","Required page not in RAM","Disk is full","Process ends"],a:1},

{q:"Thrashing means?",o:["CPU working fast","Excessive paging causing low CPU utilization","Deadlock state","Memory overflow"],a:1},
{q:"Segmentation divides memory into?",o:["Equal fixed parts","Variable size logical segments","Pages","Frames"],a:1},
{q:"Internal fragmentation occurs in?",o:["Segmentation","Paging","Linked list","None"],a:1},
{q:"External fragmentation occurs in?",o:["Paging","Segmentation","Fixed partitioning","Thrashing"],a:1},
{q:"Which page replacement algorithm has least page faults?",o:["FIFO","LRU","Optimal","MRU"],a:2},

{q:"LRU stands for?",o:["Last Recently Used","Least Recently Used","Least Random Unit","Last Random Use"],a:1},
{q:"FIFO page replacement removes?",o:["Least used page","Most used page","Oldest page in memory","Newest page"],a:2},
{q:"Belady's anomaly occurs in?",o:["LRU","Optimal","FIFO","LFU"],a:2},
{q:"Spooling is related to?",o:["CPU","Memory","I/O devices like printer","Deadlock"],a:2},
{q:"Buffering is used to?",o:["Speed up CPU","Temporarily store data during I/O transfer","Manage deadlock","None"],a:1},

{q:"File system is responsible for?",o:["CPU scheduling","Managing files and directories on disk","RAM management","Networking"],a:1},
{q:"Which is NOT a file allocation method?",o:["Contiguous","Linked","Indexed","Circular"],a:3},
{q:"Directory is?",o:["File type","Container that stores file names and locations","Process","Thread"],a:1},
{q:"Absolute path starts from?",o:["Current directory","Root directory","Home directory","Desktop"],a:1},
{q:"Relative path starts from?",o:["Root directory","Current directory","Home","System directory"],a:1},

{q:"Semaphore is used for?",o:["Memory management","Process synchronization","File management","CPU scheduling"],a:1},
{q:"Mutex stands for?",o:["Multiple Exchange","Mutual Exclusion","Memory Unit Exchange","None"],a:1},
{q:"Critical section is?",o:["CPU core","Code segment accessing shared resources","Memory area","Disk sector"],a:1},
{q:"Race condition occurs when?",o:["CPU is slow","Multiple processes access shared data simultaneously causing conflict","Memory is less","Disk is full"],a:1},
{q:"RAID stands for?",o:["Random Array of Independent Disks","Redundant Array of Independent Disks","Rapid Array of Inexpensive Drives","None"],a:1},
{q:"Which disk scheduling gives minimum seek time?",o:["FCFS","SSTF","SCAN","LOOK"],a:1},
],

DBMS:[
    {q:"DBMS stands for?",o:["Data Backup Management System","Database Management System","Data Based Memory System","None"],a:1},
{q:"Which language is used to interact with database?",o:["HTML","CSS","SQL","Python"],a:2},
{q:"SQL stands for?",o:["Structured Query Language","Simple Query Language","Sequential Query Logic","Standard Query List"],a:0},
{q:"Which command creates a new table?",o:["ALTER TABLE","DROP TABLE","CREATE TABLE","MAKE TABLE"],a:2},
{q:"Which command deletes entire table with structure?",o:["DELETE","DROP","TRUNCATE","REMOVE"],a:1},

{q:"Which command deletes all rows but keeps structure?",o:["DROP","DELETE","TRUNCATE","REMOVE"],a:2},
{q:"Which command retrieves data from table?",o:["INSERT","UPDATE","SELECT","DELETE"],a:2},
{q:"Which command inserts data into table?",o:["SELECT","INSERT INTO","UPDATE","ADD"],a:1},
{q:"Which command updates existing data?",o:["INSERT","MODIFY","UPDATE","ALTER"],a:2},
{q:"WHERE clause is used for?",o:["Sorting data","Filtering rows based on condition","Grouping data","Joining tables"],a:1},

{q:"ORDER BY clause is used for?",o:["Filtering","Grouping","Sorting results","Joining"],a:2},
{q:"Default sorting order of ORDER BY?",o:["DESC","Random","ASC","None"],a:2},
{q:"GROUP BY clause is used for?",o:["Sorting","Filtering","Grouping rows with same values","Joining tables"],a:2},
{q:"HAVING clause is used with?",o:["WHERE","ORDER BY","GROUP BY","JOIN"],a:2},
{q:"Difference between WHERE and HAVING?",o:["No difference","WHERE filters rows, HAVING filters groups","HAVING filters rows, WHERE filters groups","None"],a:1},

{q:"Primary key is?",o:["Duplicate allowed","NULL allowed","Uniquely identifies each row","Foreign reference"],a:2},
{q:"Foreign key is?",o:["Key in same table","References primary key of another table","Allows duplicates only","None"],a:1},
{q:"Unique key difference from primary key?",o:["Unique allows NULL, primary does not","Both are same","Primary allows NULL","None"],a:0},
{q:"Composite key is?",o:["Single column key","Key with two or more columns","Foreign key","Unique key"],a:1},
{q:"Candidate key is?",o:["Only primary key","Any key that can be primary key","Foreign key","None"],a:1},

{q:"Super key is?",o:["Only primary key","Set of attributes that uniquely identifies a row","Foreign key","Composite key only"],a:1},
{q:"NULL means?",o:["Zero","Empty string","Unknown or missing value","False"],a:2},
{q:"Which aggregate function counts rows?",o:["SUM()","AVG()","COUNT()","MAX()"],a:2},
{q:"Which aggregate function returns highest value?",o:["MIN()","AVG()","COUNT()","MAX()"],a:3},
{q:"Which aggregate function returns lowest value?",o:["MAX()","MIN()","SUM()","COUNT()"],a:1},

{q:"DISTINCT keyword is used for?",o:["Sorting data","Removing duplicate values","Filtering NULL","Joining tables"],a:1},
{q:"LIKE operator is used for?",o:["Exact match","Pattern matching","Joining tables","Sorting"],a:1},
{q:"% in LIKE means?",o:["Single character","Zero or more characters","Exactly one char","None"],a:1},
{q:"_ in LIKE means?",o:["Zero or more characters","Any number","Exactly one character","None"],a:2},
{q:"BETWEEN operator selects?",o:["Values outside range","Values within given range inclusive","Only equal values","NULL values"],a:1},

{q:"IN operator is used for?",o:["Range check","Pattern match","Matching value in a list","NULL check"],a:2},
{q:"INNER JOIN returns?",o:["All rows from left table","All rows from right table","Only matching rows from both tables","All rows from both"],a:2},
{q:"LEFT JOIN returns?",o:["Only matching rows","All rows from left and matching from right","All rows from right","None"],a:1},
{q:"RIGHT JOIN returns?",o:["All rows from left","Only matching rows","All rows from right and matching from left","None"],a:2},
{q:"FULL OUTER JOIN returns?",o:["Only matching rows","All rows from left only","All rows from both tables","None matching"],a:2},

{q:"Normalization is used for?",o:["Increasing redundancy","Reducing data redundancy and improving integrity","Joining tables","Indexing"],a:1},
{q:"1NF requires?",o:["No partial dependency","No transitive dependency","Atomic values in each column","BCNF"],a:2},
{q:"2NF requires?",o:["1NF + no partial dependency","1NF + no transitive dependency","Atomic values","None"],a:0},
{q:"3NF requires?",o:["2NF + no partial dependency","No atomic values","2NF + no transitive dependency","BCNF only"],a:2},
{q:"BCNF is stricter version of?",o:["1NF","2NF","3NF","4NF"],a:2},

{q:"Index in database is used for?",o:["Storing data","Faster data retrieval","Joining tables","Normalization"],a:1},
{q:"View in database is?",o:["Physical table","Virtual table based on query","Index","Stored procedure"],a:1},
{q:"Stored procedure is?",o:["Temporary table","Virtual table","Precompiled set of SQL statements","Index"],a:2},
{q:"Trigger is?",o:["Manual SQL query","Automatic action executed on table event","View","Stored procedure"],a:1},
{q:"Transaction in database means?",o:["Single SQL query","Set of operations treated as single unit","Table join","Index creation"],a:1},

{q:"ACID stands for?",o:["Atomicity,Consistency,Isolation,Durability","Access,Control,Index,Data","None","Atomic,Commit,Insert,Delete"],a:0},
{q:"Atomicity means?",o:["Transaction partially completes","All or nothing - transaction fully completes or fully fails","Data is consistent","Isolation of transactions"],a:1},
{q:"Durability means?",o:["Data is isolated","Transaction completes fully","Committed data persists even after crash","Data is consistent"],a:2},
{q:"DDL stands for?",o:["Data Definition Language","Data Display Language","Dynamic Data Language","None"],a:0},
{q:"DML stands for?",o:["Data Manipulation Language","Data Management Logic","Dynamic Memory Language","None"],a:0},
{q:"DCL stands for?",o:["Data Control Language","Dynamic Control Logic","Data Commit Language","None"],a:0},
{q:"GRANT command belongs to?",o:["DDL","DML","DCL","TCL"],a:2},
{q:"COMMIT command belongs to?",o:["DDL","DML","DCL","TCL"],a:3},
],

ComputerNetwork:[
    {q:"Computer Network is?",o:["Single computer system","Group of interconnected computers sharing resources","Software application","Operating system"],a:1},
{q:"WWW stands for?",o:["World Wide Web","World Wide Wire","Wide World Web","World Web Wire"],a:0},
{q:"Internet is?",o:["Local network","Single computer","Global network of networks","Private network only"],a:2},
{q:"Full form of LAN?",o:["Large Area Network","Local Area Network","Light Area Network","Linked Area Network"],a:1},
{q:"Full form of WAN?",o:["Wide Area Network","Wired Area Network","Web Area Network","World Area Network"],a:0},

{q:"Full form of MAN?",o:["Main Area Network","Medium Area Network","Metropolitan Area Network","Multiple Area Network"],a:2},
{q:"Which network covers smallest area?",o:["WAN","MAN","LAN","Internet"],a:2},
{q:"Which network covers largest area?",o:["LAN","MAN","PAN","WAN"],a:3},
{q:"IP stands for?",o:["Internet Protocol","Internal Process","Input Port","Internet Process"],a:0},
{q:"IP address is used for?",o:["Identifying user","Uniquely identifying device on network","Storing data","None"],a:1},

{q:"IPv4 address is how many bits?",o:["16 bits","64 bits","32 bits","128 bits"],a:2},
{q:"IPv6 address is how many bits?",o:["32 bits","64 bits","128 bits","256 bits"],a:2},
{q:"DNS stands for?",o:["Data Network System","Domain Name System","Dynamic Name Server","None"],a:1},
{q:"DNS is used for?",o:["Assigning IP","Converting domain name to IP address","Encrypting data","Routing packets"],a:1},
{q:"HTTP stands for?",o:["HyperText Transfer Protocol","HyperText Transport Process","High Transfer Text Protocol","None"],a:0},

{q:"HTTPS is HTTP with?",o:["Higher speed","Extra header","Security using SSL/TLS","None"],a:2},
{q:"Default port of HTTP?",o:["21","80","443","25"],a:1},
{q:"Default port of HTTPS?",o:["80","21","25","443"],a:3},
{q:"FTP stands for?",o:["File Transfer Protocol","Fast Transfer Process","File Transport Program","None"],a:0},
{q:"FTP default port?",o:["80","25","21","443"],a:2},

{q:"SMTP is used for?",o:["Receiving email","Transferring files","Sending email","Browsing web"],a:2},
{q:"Full form of SMTP?",o:["Simple Mail Transfer Protocol","Secure Mail Transport Process","Standard Mail Transfer Program","None"],a:0},
{q:"Which protocol assigns IP address automatically?",o:["DNS","FTP","DHCP","ARP"],a:2},
{q:"DHCP stands for?",o:["Dynamic Host Control Protocol","Dynamic Host Configuration Protocol","Data Host Config Program","None"],a:1},
{q:"MAC address is?",o:["Software address","Logical address","Physical hardware address of network device","IP address"],a:2},

{q:"MAC address is how many bits?",o:["32 bits","64 bits","48 bits","128 bits"],a:2},
{q:"ARP stands for?",o:["Address Resolution Protocol","Automatic Routing Process","Address Routing Program","None"],a:0},
{q:"ARP is used for?",o:["Sending email","Converting IP address to MAC address","Assigning IP","Encrypting data"],a:1},
{q:"OSI model has how many layers?",o:["4","5","6","7"],a:3},
{q:"Full form of OSI?",o:["Open System Interconnection","Open Source Interface","Optical System Integration","None"],a:0},

{q:"Which is lowest layer of OSI model?",o:["Data Link","Network","Physical","Transport"],a:2},
{q:"Which is highest layer of OSI model?",o:["Transport","Session","Presentation","Application"],a:3},
{q:"Network layer is which layer in OSI?",o:["2nd","4th","3rd","5th"],a:2},
{q:"Transport layer is responsible for?",o:["Routing packets","Physical transmission","End to end communication and reliability","Encryption"],a:2},
{q:"TCP stands for?",o:["Transfer Control Protocol","Transmission Control Protocol","Transport Communication Process","None"],a:1},

{q:"UDP stands for?",o:["User Datagram Protocol","Universal Data Process","User Data Program","Unified Datagram Protocol"],a:0},
{q:"TCP is which type of protocol?",o:["Connectionless","Unreliable","Connection oriented and reliable","Fast but unreliable"],a:2},
{q:"UDP is which type of protocol?",o:["Connection oriented","Reliable","Slow","Connectionless and faster"],a:3},
{q:"Which protocol is used for video streaming?",o:["TCP","HTTP","UDP","FTP"],a:2},
{q:"Router is used for?",o:["Connecting devices in LAN","Routing packets between different networks","Amplifying signal","Switching frames"],a:1},

{q:"Switch operates at which OSI layer?",o:["Physical layer","Network layer","Data Link layer","Transport layer"],a:2},
{q:"Hub operates at which OSI layer?",o:["Data Link","Network","Physical layer","Transport"],a:2},
{q:"Difference between Switch and Hub?",o:["No difference","Switch sends data to all, Hub to specific","Hub sends to all, Switch sends to specific device","None"],a:2},
{q:"Firewall is used for?",o:["Boosting speed","Network security by filtering traffic","Assigning IP","Routing packets"],a:1},
{q:"Which topology connects all devices to central device?",o:["Bus","Ring","Mesh","Star"],a:3},

{q:"Which topology connects devices in circular manner?",o:["Star","Bus","Ring","Mesh"],a:2},
{q:"In Bus topology, all devices share?",o:["Switch","Single common cable","Router","Hub"],a:1},
{q:"Bandwidth means?",o:["Network security","Speed of CPU","Maximum data transfer rate of network","Storage capacity"],a:2},
{q:"Latency means?",o:["Data transfer rate","Bandwidth size","Delay in data transmission","Network security"],a:2},
{q:"VPN stands for?",o:["Very Private Network","Virtual Public Network","Virtual Private Network","Verified Personal Network"],a:2},
{q:"VPN is used for?",o:["Increasing bandwidth","Secure private connection over public network","Assigning MAC address","DNS resolution"],a:1},
],

GeneralAptitude:[
{q:"If 2x + 3 = 11, value of x?",o:["3","4","5","6"],a:1},
{q:"Speed = Distance / ?",o:["Area","Time","Mass","Force"],a:1},
{q:"A train 100m long passes a pole in 10 sec, speed?",o:["5 m/s","10 m/s","15 m/s","20 m/s"],a:1},
{q:"LCM of 4 and 6?",o:["12","24","6","8"],a:0},
{q:"HCF of 12 and 18?",o:["6","12","3","9"],a:0},

{q:"25% of 200?",o:["25","75","50","100"],a:2},
{q:"If price increases 20% then decreases 20%, net change?",o:["0%","4% decrease","4% increase","2% decrease"],a:1},
{q:"Simple interest formula?",o:["P×R×T/100","P+R+T","P×R/T","P/R×T"],a:0},
{q:"Average of 10, 20, 30?",o:["15","25","20","30"],a:2},
{q:"Next number in series: 2, 4, 8, 16, ?",o:["20","24","32","18"],a:2},

{q:"If A is faster than B and B is faster than C, who is slowest?",o:["A","B","C","Cannot say"],a:2},
{q:"Work done by A in 10 days, in 5 days A completes?",o:["1/4","1/3","1/2","2/3"],a:2},
{q:"Profit = Selling Price - ?",o:["Tax","Discount","Cost Price","Interest"],a:2},
{q:"If cost price=100, selling price=120, profit%?",o:["10%","15%","20%","25%"],a:2},
{q:"Ratio 3:5, if first part is 15, second part?",o:["20","25","30","35"],a:1},

{q:"A can do work in 6 days, B in 12 days, together in?",o:["3 days","4 days","5 days","6 days"],a:1},
{q:"Square root of 144?",o:["11","12","13","14"],a:1},
{q:"Cube of 3?",o:["6","9","18","27"],a:3},
{q:"If 30% of x = 90, then x?",o:["200","250","300","350"],a:2},
{q:"A boat goes 30 km upstream in 3 hrs, speed of boat?",o:["5 km/h","8 km/h","10 km/h","12 km/h"],a:2},

{q:"Next in series: 1, 4, 9, 16, ?",o:["20","25","30","36"],a:1},
{q:"If today is Monday, after 100 days?",o:["Monday","Tuesday","Wednesday","Thursday"],a:2},
{q:"Compound interest is calculated on?",o:["Principal only","Interest only","Principal + accumulated interest","None"],a:2},
{q:"Two numbers ratio 2:3, sum is 50, larger number?",o:["20","25","30","35"],a:2},
{q:"A shopkeeper gives 10% discount on Rs.500, SP?",o:["Rs.400","Rs.450","Rs.480","Rs.490"],a:1},

{q:"If 5 men do work in 8 days, 10 men do same work in?",o:["2 days","4 days","6 days","8 days"],a:1},
{q:"Train travels 360 km in 4 hrs, speed in m/s?",o:["20 m/s","25 m/s","30 m/s","35 m/s"],a:1},
{q:"Perimeter of rectangle with l=10, b=5?",o:["25","30","50","15"],a:1},
{q:"Area of circle with radius 7? (π=22/7)",o:["144","154","164","174"],a:1},
{q:"Volume of cube with side 3?",o:["9","18","27","36"],a:2},

{q:"If A:B = 2:3 and B:C = 3:4, then A:C?",o:["1:2","2:4","1:3","3:4"],a:1},
{q:"Ages of A and B are 3:5, sum is 40, A's age?",o:["10","15","20","25"],a:1},
{q:"A number increased by 15% gives 92, original number?",o:["70","75","80","85"],a:2},
{q:"Next in series: 3, 6, 11, 18, 27, ?",o:["36","38","40","42"],a:2},
{q:"If selling price = cost price, then profit is?",o:["10%","5%","0%","Loss"],a:2},

{q:"Distance between cities A and B is 120 km, speed 40 km/h, time?",o:["2 hrs","3 hrs","4 hrs","5 hrs"],a:1},
{q:"Odd one out: 2, 3, 4, 6, 8?",o:["2","3","4","8"],a:1},
{q:"Sum of first 10 natural numbers?",o:["45","50","55","60"],a:2},
{q:"If 12 oranges cost Rs.60, cost of 8 oranges?",o:["Rs.30","Rs.35","Rs.40","Rs.45"],a:2},
{q:"Pipe fills tank in 6 hrs, in 2 hrs it fills?",o:["1/4","1/3","1/2","2/3"],a:1},

{q:"A number divisible by both 4 and 6 is also divisible by?",o:["8","10","12","16"],a:2},
{q:"Discount% = (Discount / ?) × 100",o:["SP","CP","MP","Profit"],a:2},
{q:"If x:y = 3:4 and y:z = 2:3, then x:z?",o:["1:2","3:6","1:3","2:3"],a:0},
{q:"A clock shows 3:00, angle between hands?",o:["60°","75","90°","120°"],a:2},
{q:"Next in series: 1, 1, 2, 3, 5, 8, ?",o:["11","12","13","14"],a:2},

{q:"If loss% = 20% and CP = 500, SP?",o:["Rs.350","Rs.375","Rs.400","Rs.425"],a:2},
{q:"Two pipes fill tank in 3 and 6 hrs, together in?",o:["1 hr","2 hrs","3 hrs","4 hrs"],a:1},
{q:"Area of triangle with base 10 and height 6?",o:["25","30","35","40"],a:1},
{q:"If 40% of a number is 80, the number is?",o:["160","180","200","220"],a:2},
{q:"Remainder when 100 is divided by 7?",o:["1","2","3","4"],a:0},
{q:"If salary increases from 8000 to 10000, increase%?",o:["20%","22%","25%","30%"],a:2},
],

};

/* ================= INIT CATEGORIES ================= */

function initCategories() {
    let select = document.getElementById("categorySelect");
    let grid = document.getElementById("categoryGrid");

    select.innerHTML = "";
    grid.innerHTML = "";

    Object.keys(questionBank).forEach(cat => {

        let opt = document.createElement("option");
        opt.value = cat;
        opt.textContent = cat;
        select.appendChild(opt);

        let div = document.createElement("div");
        div.textContent = cat;
        grid.appendChild(div);
    });
}

/* ================= QUIZ SETUP ================= */

function openQuizSetup() {
    document.getElementById("quizSetup").classList.toggle("hidden");
}

/* ================= QUIZ LOGIC ================= */

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let timerInterval;
let time = 15;

function startQuiz() {

    let cat = document.getElementById("categorySelect").value;
    let count = parseInt(document.getElementById("questionCountSelect").value);

    let availableQuestions = questionBank[cat];

    if (count > availableQuestions.length) {
        alert("Not enough questions in this category yet!");
        return;
    }

    // Shuffle properly
    let shuffled = [...availableQuestions].sort(() => 0.5 - Math.random());

    currentQuestions = shuffled.slice(0, count);

    currentIndex = 0;
    score = 0;

    mainApp.classList.add("hidden");
    quizSection.classList.remove("hidden");

    showQuestion();
}

function showQuestion() {

    if (currentIndex >= currentQuestions.length) {
        endQuiz();
        return;
    }

    let q = currentQuestions[currentIndex];
    questionTitle.innerText = q.q;

    options.innerHTML = "";

    q.o.forEach((opt, i) => {
        let div = document.createElement("div");
        div.className = "option";
        div.innerText = opt;
        div.onclick = () => checkAnswer(i);
        options.appendChild(div);
    });

    time = 15;
    timeLeft.innerText = time;

    timerInterval = setInterval(() => {
        time--;
        timeLeft.innerText = time;

        if (time <= 0) {
            clearInterval(timerInterval);
            currentIndex++;
            showQuestion();
        }
    }, 1000);
}

function checkAnswer(i) {

    clearInterval(timerInterval);

    let correct = currentQuestions[currentIndex].a;
    let all = document.querySelectorAll(".option");

    all.forEach((el, index) => {
        if (index === correct) el.classList.add("correct");
        else if (index === i) el.classList.add("wrong");
    });

    if (i === correct) score++;

    setTimeout(() => {
        currentIndex++;
        showQuestion();
    }, 1000);
}

function endQuiz() {

    quizSection.classList.add("hidden");
    resultSection.classList.remove("hidden");

    let percent = Math.round((score / currentQuestions.length) * 100);

    if (percent >= 80)
        resultHeading.innerText = "Outstanding Performance! 🏆";
    else if (percent >= 50)
        resultHeading.innerText = "Good Job! 👍";
    else
        resultHeading.innerText = "Keep Practicing! 💪";

    resultText.innerText = `You scored ${score}/${currentQuestions.length} (${percent}%)`;

    saveHistory(score, percent);
}

/* ================= HISTORY ================= */

function saveHistory(score, percent) {

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if (!currentUser) {
        console.error("No user is currently logged in.");
        return;
    }

    let user = users.find(x => x.u === currentUser.u);

    if (!user) {
        console.error("User not found in localStorage.");
        return;
    }

    if (!Array.isArray(user.history)) {
        user.history = [];
    }

    user.history.push({
        score,
        percent
    });

    localStorage.setItem("users", JSON.stringify(users));

    currentUser = user;

    updateLeaderboard();
}

function loadHistory() {

    historyList.innerHTML = "";

    currentUser.history.forEach(h => {
        historyList.innerHTML += `
        <div class="history-item">
            Score: ${h.score} (${h.percent}%)
            <div class="progress-bar">
                <div class="progress" style="width:${h.percent}%"></div>
            </div>
        </div>`;
    });
}

function updateStats() {

    let total = currentUser.history.length;

    let avg = total
        ? Math.round(currentUser.history.reduce((a, b) => a + b.percent, 0) / total)
        : 0;

    totalQuiz.innerText = total;
    avgScore.innerText = avg + "%";
}

function goHome() {

    resultSection.classList.add("hidden");
    mainApp.classList.remove("hidden");

    loadHistory();
    updateStats();
}

function updateLeaderboard() {

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let ranked = users.map(user => {

        let total = user.history.length;

        let avg = total
            ? Math.round(user.history.reduce((a, b) => a + b.percent, 0) / total)
            : 0;

        return {
            name: user.u,
            average: avg
        };

    });

    ranked.sort((a, b) => b.average - a.average);

    let leaderboardList = document.getElementById("leaderboardList");
    leaderboardList.innerHTML = "";

    ranked.slice(0,10).forEach((player, index) => {

        leaderboardList.innerHTML += `
        <div class="leaderboard-item">
            <div class="rank">#${index + 1}</div>
            <div class="leader-name">${player.name}</div>
            <div class="leader-score">${player.average}%</div>
        </div>
        `;
    });
}

// inialiaze app
restoreSession();
