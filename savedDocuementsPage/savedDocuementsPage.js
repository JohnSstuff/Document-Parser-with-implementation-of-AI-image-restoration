
// JS that handles the dropdown menu for the filter button
document.addEventListener("DOMContentLoaded", function() {

    const filterBtn = document.getElementById("FilterButton");
    const filterDropdown = document.querySelector(".FilterDropdown");

    filterBtn.addEventListener("click", function(event) {
        event.stopPropagation(); 
        filterDropdown.classList.toggle("show");
    });

    document.addEventListener("click", function(event) {
        if (!filterDropdown.contains(event.target) && !filterBtn.contains(event.target)) {
            filterDropdown.classList.remove("show");
        }   
    });
});

// JS that dispays a count of the number of seletced files next to the upload button
const chosenFiles = document.getElementById("SelectFileSavedDocPage");
const fileCountDisplay = document.getElementById("fileNameDisplay");

chosenFiles.addEventListener("change", function() {
    const numOfFiles = this.files.length;
    // If there are no selcted files --- Defult State
    if (numOfFiles === 0) {
        fileCountDisplay.textContent = "No files selected";
    }
    // For one file it will display their name next to the text "selected"
    else if (numOfFiles === 1) {
        fileCountDisplay.textContent = this.files[0].name + " selected";
    }
    // When more than one file is selected, it will just show the number of files, not their name, plus "files selected"
    else {
        fileCountDisplay.textContent = numOfFiles + " files selected";
    }
});


// New code
// Hanldes the documents section of the page - Includes:
document.addEventListener("DOMContentLoaded", function () {

    const listOfDocuments = document.querySelector(".DocumentList");
    const uploadBtn = document.getElementById("UploadButtonSavedDocPage");
    const inputAFile = document.getElementById("SelectFileSavedDocPage");

    // Assigns an icon based off the filetype

    function getIcon(fileName){
        const extension = fileName.split('.').pop().toLowerCase();

        // Double check here on file types MAY CHANGE LATER WHEN ICONS ARE CHANGED/FILELIMITS ARE ADDED
        const iconMap = {
            pdf: "fa-file-pdf",
            doc: "fa-file-word",
            docx: "fa-file-word",
            xls: "fa-file-excel",
            xlsx: "fa-file-excel",
            ppt: "fa-file-powerpoint",
            pptx: "fa-file-powerpoint"

        };

        return iconMap[extension] || "fa-file";
    }

    // Handles the empty state display for the documents section
    function displayEmptyState() {
        const emptyDoc = document.createElement("div");
        emptyDoc.className = "EmptyDocumentList";
        emptyDoc.innerHTML = "<p>No documents uploaded yet. Please use the upload button to add your documents here.</p>";
        listOfDocuments.appendChild(emptyDoc);
    }

    // Gets rid of the empty state display when something is uploaded to the documents sectiom
    function removeEmptyState() {
        const emptyState = listOfDocuments.querySelector(".EmptyDocumentList");
        if (emptyState) emptyState.remove();
    }
    
    // Checks if the number of documents is equal to zero, and makes the empty state show if so
    function checkEmpty() {
        const items = listOfDocuments.querySelectorAll(".DocumentItem");
        if (items.length === 0) {
            displayEmptyState();
        }
    }


    // This section will handle the documents and how they function

    function createDocumentElement(fileName) {

        const doc = document.createElement("div");
        doc.className = "DocumentItem";

        //Reccomended by freind for future use when backend working
        // doc.dataset.filename = fileName

        // Sets the HTML for the file
        doc.innerHTML =  `
            <div class="DocumentIcon">
                <i class="fa-solid ${getIcon(fileName)}"></i>
            </div>
            <div class="DocumentInfo">
                <span class="DocumentName">${fileName}</span>
            </div>
            <div class="DocumentActions">
                <button class="DownloadButton" title="Download">
                    <i class="fa-solid fa-download"></i>
                </button>
                <button class="DeleteButton" title="Delete">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
            `;

            return doc;
    }

    // Adds the file
    function addDocument(fileName) {
        removeEmptyState();
        const docElement = createDocumentElement(fileName);

        docElement.dataset.fileName = fileName;

        listOfDocuments.appendChild(docElement);
    }

    // This section will handle the events when a user selects a function (Download, delete etc)

    listOfDocuments.addEventListener("click", function (e){

        const documentItem = e.target.closest(".DocumentItem");
        if (!documentItem) return;

        // Delete button 
        if (e.target.closest(".DeleteButton")){
            documentItem.remove();
            checkEmpty();
        }

        // Download button - NOT FULLY IMPLMENTED NEED HELP HERE
        if (e.target.closest(".DownloadButton")){
            const fileName = documentItem.dataset.fileName;
            // Temp alert
            alert(`You are downloading ${fileName} in spirt, not in reality`);
        }
    });

    // This section will handle uploads

    // Upload button is clicked with files selected
    uploadBtn.addEventListener("click", function(){

        const files = inputAFile.files;

        if (files.length === 0) {
            alert("No files selected, please select one or more files to upload.");
            return;
        }

        for (let i = 0; i < files.length; i++) {
            addDocument(files[i].name);
        }

        alert("Files Successfully uploaded!");

        inputAFile.value = "";

    });

    

    // Test add files
    function addTestDocuments() {
        const testFiles = [
            "Report.pdf", "Budget.xlsx", "Presentation.pptx",
            "Notes.docx", "DesignMockup.pdf", "Invoice.xlsx",
            "Summary.docx", "DataAnalysis.xlsx", "Slides.pptx",
            "Contract.pdf", "MeetingMinutes.docx",
            "ProjectPlan.pdf", "FinancialReport.xlsx",
            "MarketingDeck.pptx", "ResearchPaper.pdf", "UserGuide.docx", "SalesData.xlsx", "Strategy.pptx",
            "Roadmap.pdf", "PerformanceReview.docx", "ExpenseReport.xlsx", "TeamPresentation.pptx",
            "ProductSpecs.pdf", "ClientProposal.docx", "AnnualReport.xlsx", "CompanyOverview.pptx",
        ];

        testFiles.forEach(file => addDocument(file));
    }

    // Uncomment this line to stress test scrolling
    addTestDocuments();

    // Comment this out when checking the add test documents bit above
    // checkEmpty();

});
