git init
echo "function greet() { console.log('Hello World'); }" > App.js
git add App.js
git commit -m "Initial commit with greet() function"
git checkout -b feature1
echo "function greet() { console.log('Hello from Alice'); }" > App.js
git add App.js
git commit -m "Alice: updated greet() message"

git checkout main


git checkout -b feature2
echo "function greet() { console.log('Hello from Bob'); }" > App.js
git add App.js
git commit -m "Bob: updated greet() message"


git checkout main
git merge feature1


git merge feature2
