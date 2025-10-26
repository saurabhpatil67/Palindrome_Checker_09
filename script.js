const isPalindrome = (str) => {
    const clearStr = str.toLowerCase().replace(/[^a-z0-9]/g,'');
    console.log("This is clear string " + clearStr);

    const reverseStr = str.split('').reverse().join('');
    console.log("This is reverse string " + reverseStr);
    
    return clearStr === reverseStr;
}

const palindromeChecker = () => {
    const inputValue = document.getElementById('input-text');
    const result = document.getElementById('result');

    if(isPalindrome(inputValue.value)){
        result.textContent = `${inputValue.value} Is a Palindrome` ;
        result.style.color = 'green';
    }else{
        result.textContent = `${inputValue.value} Is Not a Palindrome` ;
        result.style.color = 'red';
    }

    // add fadeIn class in js (Animation) class is already created in CSS.
    result.classList.add('fadeIn');

    // After click on button input field empty.
    inputValue.value = '';


}

document.getElementById('checkBtn').addEventListener('click', palindromeChecker);