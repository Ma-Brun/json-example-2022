import data from './csvjson.json' with { type: 'json' };
// console.log(data[0].title);
// console.log(data[0]["# Pages"])

// fetch('./csvjson.json')
//     .then((response) => response.json())
//     .then((json) => console.log(json));

async function avgTimeOnTBR() {
    let totalTimeOnTBR = 0;
    for (let i = 0; i < data.length; i++) {
        const timeOnTBR = data[i]["Time on TBR (days)"];
        if (timeOnTBR === "N/A") {
            totalTimeOnTBR = totalTimeOnTBR + 0;
        } else {   
            totalTimeOnTBR = totalTimeOnTBR + timeOnTBR;
        };
    };
    console.log('Total Time on TBR: ' + totalTimeOnTBR + ' days');
    
    try {
    const averageTimeOnTBR = totalTimeOnTBR / data.length;
    console.log('Average Time on TBR: ' + averageTimeOnTBR.toFixed(2) + ' days');
    }
    catch (error) {
        console.error('Error calculating average time on TBR: ' + error.message);
    }
}

async function favGenre() {
    let genreCount = new Map();
    for (let i = 0; i < data.length; i++) {
        const genre = data[i]["category"];
        if (genreCount.has(genre)) {
            genreCount.set(genre, genreCount.get(genre) + 1);
        } else {
            genreCount.set(genre, 1);
        }
    }
    console.log('Favorite Genre: ' + [...genreCount.entries()].reduce((a, b) => b[1] > a[1] ? b : a)[0]);
}

async function percentBooksRead() {
    let readCount = 0;
    for (let i = 0; i < data.length; i++) {
        const status = data[i]["read?"];
        if (status === "Yes") {
            readCount++;
        }
    }
    const percentage = (readCount / data.length) * 100;
    console.log('Percentage of Books Read: ' + percentage.toFixed(2) + '%');
}

async function author() {
    let authorCount = new Map();
    for (let i = 0; i < data.length; i++) {
        const author = data[i]["author"];
        if (authorCount.has(author)) {
            authorCount.set(author, authorCount.get(author) + 1);
        } else {
            authorCount.set(author, 1);
        }
    }
    console.log('Favorite Author: ' + [...authorCount.entries()].reduce((a, b) => b[1] > a[1] ? b : a)[0]);
}

function dateParser(dateString){
    if (!dateString || dateString === "N/A") {
        return null;
    }
    let monthFinal = "";
    const months = {
        "January": "01",
        "February": "02",
        "March": "03",
        "April": "04",
        "May": "05",
        "June": "06",
        "July": "07",
        "August": "08",
        "September": "09",
        "October": "10",
        "November": "11",
        "December": "12"
    };
    let formattedDate = dateString.trim().replace(",", "");
    for (const month in months) {
        if (formattedDate.includes(month)) {
            monthFinal = months[month];
            formattedDate = formattedDate.replace(month, monthFinal);
            formattedDate = formattedDate.replaceAll(" ", "/");
            break;
        }
    }
    const parsed = new Date(formattedDate);
    return Number.isNaN(parsed.getTime()) ? null : parsed;
    
}



async function averageTimeToRead() {
    let totalTimeToRead = 0;
    let readBooksCount = 0;
    for (let i = 0; i < data.length; i++) {
        const dateOfPurchase = dateParser(data[i]["Date Bought"]);
        const dateFinished = dateParser(data[i]["Date Read"]);
        const isRead = data[i]["read?"];
        if (!dateOfPurchase) {
            continue;
        }
        const endDate = (isRead === "Yes" && dateFinished) ? dateFinished : new Date();
        const timeToRead = endDate.getTime() - dateOfPurchase.getTime();
        totalTimeToRead = totalTimeToRead + timeToRead;
        readBooksCount++;
    }
    if (readBooksCount === 0) {
        console.log('Average Time to Read: N/A (no valid read dates)');
        return;
    }
    const averageTimeToRead = (totalTimeToRead / readBooksCount) / (1000 * 60 * 60 * 24);
    console.log('Average Time to Read: ' + averageTimeToRead.toFixed(2) + ' days');
}

async function bookPurchasesByMonth() {
    let monthCount = new Map();
    for (let i = 0; i < data.length; i++) {
        const dateOfPurchase = dateParser(data[i]["Date Bought"]);
        if (!dateOfPurchase) {
            continue;
        }
        const month = dateOfPurchase.getMonth() + 1;
        if (monthCount.has(month)) {
            monthCount.set(month, monthCount.get(month) + 1);
        } else {
            monthCount.set(month, 1);
        }
    }
    monthCount = new Map([...monthCount.entries()].sort((a, b) => a[0] - b[0]));
    console.log('Book Purchases by Month:');
    for (const [month, count] of monthCount.entries()) {
        console.log(`Month ${month}: ${count} books`);
    }
    console.log('Most Popular Month for Book Purchases: Month ' + [...monthCount.entries()].reduce((a, b) => b[1] > a[1] ? b : a)[0] + ' with ' + [...monthCount.entries()].reduce((a, b) => b[1] > a[1] ? b : a)[1] + ' books');
}

avgTimeOnTBR();
favGenre();
percentBooksRead();
author();
averageTimeToRead();
bookPurchasesByMonth();