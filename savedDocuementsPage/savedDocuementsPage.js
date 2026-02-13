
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





// Temp code from ChatGbt to test if the scrollbar, add documents and empty state are working. This will be removed once the backend is implemented and we can fetch real data from the database.
document.addEventListener("DOMContentLoaded", function () {

    const documentList = document.querySelector(".DocumentList");
    const uploadBtn = document.getElementById("UploadButtonSavedDocPage");
    const fileInput = document.getElementById("SelectFileSavedDocPage");

    function getFileIcon(fileName) {
        const extension = fileName.split('.').pop().toLowerCase();

        switch (extension) {
            case 'pdf': return 'fa-file-pdf';
            case 'doc':
            case 'docx': return 'fa-file-word';
            case 'xls':
            case 'xlsx': return 'fa-file-excel';
            case 'ppt':
            case 'pptx': return 'fa-file-powerpoint';
            default: return 'fa-file';
        }
    }

    function removeEmptyState() {
        const emptyState = document.querySelector(".EmptyDocumentList");
        if (emptyState) emptyState.remove();
    }

    function checkIfEmpty() {
        const items = document.querySelectorAll(".DocumentItem");
        if (items.length === 0) {
            const emptyDiv = document.createElement("div");
            emptyDiv.className = "EmptyDocumentList";
            emptyDiv.innerHTML = `
                <p>No documents uploaded yet. Please use the upload button to add your documents here.</p>
            `;
            documentList.appendChild(emptyDiv);
        }
    }

    function addDocument(fileName) {

        removeEmptyState();

        const doc = document.createElement("div");
        doc.className = "DocumentItem";

        doc.innerHTML = `
            <div class="DocumentIcon">
                <i class="fa-solid ${getFileIcon(fileName)}"></i>
            </div>
            <div class="DocumentInfo">
                <span class="DocumentName">${fileName}</span>
            </div>
            <div class="DocumentActions">
                <button class="DownloadButton">
                    <i class="fa-solid fa-download"></i>
                </button>
                <button class="DeleteButton">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        `;

        // Delete functionality
        doc.querySelector(".DeleteButton").addEventListener("click", function () {
            doc.remove();
            checkIfEmpty();
        });

        documentList.appendChild(doc);
    }

    // Simulate Upload Button
    uploadBtn.addEventListener("click", function () {
        const files = fileInput.files;

        if (files.length === 0) {
            alert("Please select files first.");
            return;
        }

        for (let i = 0; i < files.length; i++) {
            addDocument(files[i].name);
        }

        fileInput.value = "";
    });

    // TEST: Add multiple documents automatically to test scrollbar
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

});
