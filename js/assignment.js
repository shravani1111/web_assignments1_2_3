const statementArray = [
    "Is these christmas?",
    "Yayy! its early",
    "Is it christmas really!",
    "No its not the chritmas",
    "Last month of the year have christmas",
    "Till then finish Javascript"
];

function Christmas(arr) {
    for (let i = 0; i < arr.length; i++) {
        const statement = arr[i].toLowerCase();
        if (statement.includes("christmas")) {
            console.log(arr[i]);
        }
    }
}

Christmas(statementArray);
