// Apply custom table styling on the frontend
document.addEventListener('DOMContentLoaded', function() {
    // Handle all tables with custom styling
    const tables = document.querySelectorAll('.wp-block-table');

    // Function to determine if dark mode is active - ONLY if dark-on class is present
    function isDarkMode() {
        return document.documentElement.classList.contains('dark-on') ||
            document.body.classList.contains('dark-on');
    }

    // Function to apply styles based on current mode
    function applyStyles() {
        const darkModeActive = isDarkMode();

        tables.forEach(table => {
            // Header Row Styling
            if (table.classList.contains('has-custom-header-row-style')) {
                // Choose light or dark mode colors based on mode
                const headerRowBgColor = darkModeActive
                    ? table.getAttribute('data-dark-header-row-bg-color') || table.getAttribute('data-header-row-bg-color')
                    : table.getAttribute('data-header-row-bg-color');
                const headerRowTextColor = darkModeActive
                    ? table.getAttribute('data-dark-header-row-text-color') || table.getAttribute('data-header-row-text-color')
                    : table.getAttribute('data-header-row-text-color');

                // Set CSS variables
                if (headerRowBgColor) {
                    table.style.setProperty('--header-row-bg-color', headerRowBgColor);
                    if (darkModeActive) {
                        table.style.setProperty('--dark-header-row-bg-color', headerRowBgColor);
                    }
                }

                if (headerRowTextColor) {
                    table.style.setProperty('--header-row-text-color', headerRowTextColor);
                    if (darkModeActive) {
                        table.style.setProperty('--dark-header-row-text-color', headerRowTextColor);
                    }
                }

                // Direct application as fallback
                const firstRow = table.querySelector('tr:first-child');
                if (firstRow) {
                    const cells = firstRow.querySelectorAll('th, td');
                    cells.forEach(cell => {
                        if (headerRowBgColor) cell.style.backgroundColor = headerRowBgColor;
                        if (headerRowTextColor) cell.style.color = headerRowTextColor;
                    });
                }
            }

            // Header Column Styling
            if (table.classList.contains('has-custom-header-column-style')) {
                const headerColBgColor = darkModeActive
                    ? table.getAttribute('data-dark-header-column-bg-color') || table.getAttribute('data-header-column-bg-color')
                    : table.getAttribute('data-header-column-bg-color');
                const headerColTextColor = darkModeActive
                    ? table.getAttribute('data-dark-header-column-text-color') || table.getAttribute('data-header-column-text-color')
                    : table.getAttribute('data-header-column-text-color');

                if (headerColBgColor) {
                    table.style.setProperty('--header-column-bg-color', headerColBgColor);
                    if (darkModeActive) {
                        table.style.setProperty('--dark-header-column-bg-color', headerColBgColor);
                    }
                }

                if (headerColTextColor) {
                    table.style.setProperty('--header-column-text-color', headerColTextColor);
                    if (darkModeActive) {
                        table.style.setProperty('--dark-header-column-text-color', headerColTextColor);
                    }
                }

                // Direct application as fallback
                const rows = table.querySelectorAll('tr');
                rows.forEach(row => {
                    const firstCell = row.querySelector('td:first-child, th:first-child');
                    if (firstCell) {
                        if (headerColBgColor) firstCell.style.backgroundColor = headerColBgColor;
                        if (headerColTextColor) firstCell.style.color = headerColTextColor;
                    }
                });
            }

            // Alternating Row Styling
            if (table.classList.contains('has-custom-row-styles')) {
                const oddRowBgColor = darkModeActive
                    ? table.getAttribute('data-dark-odd-row-bg-color') || table.getAttribute('data-odd-row-bg-color')
                    : table.getAttribute('data-odd-row-bg-color');
                const oddRowTextColor = darkModeActive
                    ? table.getAttribute('data-dark-odd-row-text-color') || table.getAttribute('data-odd-row-text-color')
                    : table.getAttribute('data-odd-row-text-color');
                const evenRowBgColor = darkModeActive
                    ? table.getAttribute('data-dark-even-row-bg-color') || table.getAttribute('data-even-row-bg-color')
                    : table.getAttribute('data-even-row-bg-color');
                const evenRowTextColor = darkModeActive
                    ? table.getAttribute('data-dark-even-row-text-color') || table.getAttribute('data-even-row-text-color')
                    : table.getAttribute('data-even-row-text-color');

                if (oddRowBgColor) table.style.setProperty('--odd-row-bg-color', oddRowBgColor);
                if (oddRowTextColor) table.style.setProperty('--odd-row-text-color', oddRowTextColor);
                if (evenRowBgColor) table.style.setProperty('--even-row-bg-color', evenRowBgColor);
                if (evenRowTextColor) table.style.setProperty('--even-row-text-color', evenRowTextColor);

                if (darkModeActive) {
                    if (oddRowBgColor) table.style.setProperty('--dark-odd-row-bg-color', oddRowBgColor);
                    if (oddRowTextColor) table.style.setProperty('--dark-odd-row-text-color', oddRowTextColor);
                    if (evenRowBgColor) table.style.setProperty('--dark-even-row-bg-color', evenRowBgColor);
                    if (evenRowTextColor) table.style.setProperty('--dark-even-row-text-color', evenRowTextColor);
                }

                // Direct application as fallback
                const rows = Array.from(table.querySelectorAll('tr:not(:first-child)'));
                rows.forEach((row, index) => {
                    if (index % 2 === 0) { // Odd rows (0-indexed after skipping header)
                        if (oddRowBgColor) row.style.backgroundColor = oddRowBgColor;
                        if (oddRowTextColor) row.style.color = oddRowTextColor;
                    } else { // Even rows
                        if (evenRowBgColor) row.style.backgroundColor = evenRowBgColor;
                        if (evenRowTextColor) row.style.color = evenRowTextColor;
                    }
                });
            }

            // Handle special case for intersection of header row and column
            if (table.classList.contains('has-custom-header-row-style') && table.classList.contains('has-custom-header-column-style')) {
                const headerRowBgColor = darkModeActive
                    ? table.getAttribute('data-dark-header-row-bg-color') || table.getAttribute('data-header-row-bg-color')
                    : table.getAttribute('data-header-row-bg-color');
                const headerRowTextColor = darkModeActive
                    ? table.getAttribute('data-dark-header-row-text-color') || table.getAttribute('data-header-row-text-color')
                    : table.getAttribute('data-header-row-text-color');

                const intersection = table.querySelector('tr:first-child td:first-child, tr:first-child th:first-child');
                if (intersection) {
                    if (headerRowBgColor) intersection.style.backgroundColor = headerRowBgColor;
                    if (headerRowTextColor) intersection.style.color = headerRowTextColor;
                }
            }
        });
    }

    // Apply styles initially
    applyStyles();

    // Listen for dark mode class changes
    // This is a helper function to detect changes to dark-on class
    const observeDarkModeChanges = () => {
        const observerOptions = { attributes: true, attributeFilter: ['class'] };

        // Create observers for both html and body elements
        const htmlObserver = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class') {
                    applyStyles();
                }
            });
        });

        const bodyObserver = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.attributeName === 'class') {
                    applyStyles();
                }
            });
        });

        // Start observing
        htmlObserver.observe(document.documentElement, observerOptions);
        bodyObserver.observe(document.body, observerOptions);
    };

    // Start observing for dark mode class changes
    observeDarkModeChanges();

    // Expose function for third-party dark mode toggles to call
    window.updateTableStyles = applyStyles;
});