// Condensed excerpts from the homework files. Each point locates the
// arrow tip as a percentage of the screenshot's width and height.
const galleries = {
    study: [
        {
            label: "Home",
            examples: [{
                file: "index", point: [34, 42],
                title: "Nesting two Flexbox layouts",
                detail: "I wanted classmates to see the navigation beside my introduction, with the links stacked above the photo. I used one flex container inside another.",
                source: "style.css",
                code: `#wrap {
    display: flex;
    gap: 12px;
}
#welcome {
    display: flex;
    flex-direction: column;
    flex: 3;
    min-width: 0;
}
main { flex: 7; min-width: 0; }`,
                note: "The outer row divides extra space in a 3-to-7 ratio. Inside the sidebar, column changes the direction for its children only. A minimum width of zero lets the two outer items shrink below their content’s preferred width."
            }]
        },
        {
            label: "Schedule",
            examples: [{
                topic: "Empty cells", file: "schedule", point: [54, 60],
                title: "Keeping classes under the right day",
                detail: "My weekly timetable uses one row per time slot. Here are three consecutive cells for Monday, Tuesday and Wednesday. I’ve hidden the GPA and exact times in the preview.",
                source: "schedule.html",
                code: `<td>Introduction to Web Design</td>
<td></td>
<td>Introduction to Web Design</td>`,
                note: "An empty cell reserves Tuesday’s place. Deleting it shifts Wednesday’s class into Tuesday. Merging two cells with colspan would also lose the boundary between those days."
            }, {
                topic: "Spanning columns", file: "schedule", point: [39, 19],
                title: "One heading, two columns",
                detail: "The profile above my timetable pairs each label with a value. Its heading needs to cover the whole table, even though it contains only one word.",
                source: "schedule.html",
                code: `<tr>
    <td colspan="2"><h2>Bio</h2></td>
</tr>
<tr>
    <td>Name</td>
    <td>Qiuyang Ze</td>
</tr>`,
                note: "The heading occupies both column positions in the first row. The span ends with that row, so the next row can still line up two separate cells."
            }]
        },
        {
            label: "Contact",
            examples: [{
                file: "contact", point: [64, 35.7],
                title: "What a form actually sends",
                detail: "Classmates can choose a shared course and suggest a meeting time. The words they see in the course menu differ from the value the form sends.",
                source: "contact.html",
                code: `<select name="classname">
    <option value="Web">Web Design</option>
    <option value="econ">Public Econ</option>
</select>
<input type="time" name="time">`,
                note: "Choose Public Econ and the form pairs the field name with its value as classname=econ. Without a name, the selection would be missing from the submitted data. The time input adds a separate field using the browser’s time picker."
            }]
        }
    ],
    gate: [
        {
            label: "The game",
            examples: [{
                topic: "Random roll", file: "index", point: [62, 64.5],
                title: "Rolling a fair 20-sided die",
                detail: "I put the calculation inside a jQuery click handler so each press of Roll d20 generates a fresh number. JavaScript handles the math.",
                source: "js/custom.js",
                code: `$("#roll-dice").click(function () {
    var roll = Math.floor(
        Math.random() * 20
    ) + 1;
    var total = roll + 4;
    // Check the total here.
});`,
                note: "Math.random() starts at zero and stays below one. Multiplying by 20 and rounding down gives 0 through 19. Adding one shifts that range to 1 through 20. For example, 0.35 becomes 7, then 8, then 12 with the bonus."
            }, {
                topic: "Result text", file: "result", point: [66, 71.4],
                title: "Testing the score and showing feedback",
                detail: "The target is 15. In this screenshot I rolled an 8. Adding four gives 12, so the else branch displays the calculation in salmon.",
                source: "js/custom.js",
                code: `if (total >= 15) {
    $("#dice-result").html(roll +
        " + 4 = " + total + ". Success!");
    $("#dice-result").css(
        "color", "lightgreen");
} else {
    $("#dice-result").html(roll +
        " + 4 = " + total + ". Failure.");
    $("#dice-result").css(
        "color", "salmon");
}`,
                note: "The equals sign matters. A roll of 11 reaches exactly 15 and succeeds. Each call to .html() replaces the previous result. Using .css() in both branches resets the color when the outcome changes."
            }, {
                topic: "Close overlay", file: "welcome", point: [73, 26.6],
                title: "Listening on one element, hiding another",
                detail: "The welcome panel sits inside a full-screen overlay. I attached the click handler to the small close icon and used a second selector to target the entire overlay.",
                source: "js/custom.js",
                code: `$(document).ready(function () {
    $("#close_btn").click(function () {
        $("#lightbox").hide();
    });
});`,
                note: "The ready handler waits for the page elements to exist. When I click the icon, .hide() hides the parent and all its children. Hiding just the icon would leave the backdrop covering the page."
            }]
        },
        {
            label: "Story",
            examples: [{
                file: "story", point: [39, 29],
                title: "Alternating scenes with CSS Grid",
                detail: "I put the image first in Act 1 and the text first in Act 2. I reversed the column proportions too, so the story always has more room than the illustration.",
                source: "css/custom.css",
                code: `.grid2to3 {
    display: grid;
    grid-template-columns: 2fr 3fr;
}
.grid3to2 {
    display: grid;
    grid-template-columns: 3fr 2fr;
}
@media only screen and (max-width: 960px) {
    .grid2to3, .grid3to2 {
        grid-template-columns: 1fr;
    }
}`,
                note: "With 1,000 pixels to divide, the first row gets 400 for the scene and 600 for the story. At 960 pixels of viewport width or less, both layouts switch to one column. The HTML order then determines which item comes first."
            }]
        },
        {
            label: "Classes",
            examples: [{
                file: "class", point: [9, 12],
                title: "Keeping twelve class icons aligned",
                detail: "Each class has a symbol and a description. I reserved a fixed column for the symbol and gave the text the remaining space, so every heading starts at the same position.",
                source: "css/custom.css",
                code: `.grid2to3.race-row {
    grid-template-columns: 96px 1fr;
    align-items: center;
    gap: 24px;
}
.race-row .two img {
    display: block;
    width: 80px;
    margin: 0 auto;
}`,
                note: "The 80-pixel icon leaves 16 pixels inside its column. Auto margins split those into eight pixels on each side. Grid centers the icon vertically even when a longer description wraps onto another line."
            }]
        },
        {
            label: "Races",
            examples: [{
                file: "race", point: [9.5, 31],
                title: "Why the portrait stays beside the text",
                detail: "I reused the story grid for all 11 races. Each portrait row has two classes on the same element, so it can keep its own column widths when the story layout stacks.",
                source: "css/custom.css",
                code: `.grid2to3.race-row {
    grid-template-columns: 96px 1fr;
}

@media only screen and (max-width: 960px) {
    .grid2to3 {
        grid-template-columns: 1fr;
    }
}`,
                note: "The first selector matches both classes together. Its two classes give it higher specificity than the single class below, even when the media query applies. A space between the class names would target a nested element instead."
            }]
        }
    ],
    matcha: [
        {
            label: "Tools",
            examples: [{
                topic: "Next button", file: "index", point: [14, 75.4],
                title: "Connecting buttons to the carousel",
                detail: "I paired each tea tool with a photo and description. The whisk starts on screen because its slide has the active class. Bootstrap handles the switch to the next tool.",
                source: "index.html",
                code: `<button type="button"
    data-bs-target="#carouselExample"
    data-bs-slide="next">
    <span class="carousel-icon-next"></span>
    <span class="visually-hidden">Next</span>
</button>`,
                note: "The target must match the carousel’s ID. The slide attribute tells Bootstrap which direction to move. The visually hidden text gives the icon button a name that screen readers can announce."
            }, {
                topic: "Slide indicators", file: "bowl", point: [89, 75.5],
                title: "Jumping straight to the bowl",
                detail: "Next moves forward by one slide. The three indicators below the tools each point to a specific slide, so readers can skip directly to the bowl.",
                source: "index.html",
                code: `<button type="button"
    data-bs-target="#carouselExample"
    data-bs-slide-to="1"
    aria-label="Matcha Bowl">
</button>`,
                note: "Bootstrap counts from zero. The whisk is 0, the bowl is 1 and the scoop is 2. Selecting 1 always shows the bowl, even if the reader starts at the scoop."
            }]
        },
        {
            label: "Recipe & quiz",
            examples: [{
                topic: "ScrollSpy", file: "recipe", point: [24.4, 14.3],
                title: "Tracking the reader’s place",
                detail: "My recipe has three steps and a quiz. I used Bootstrap ScrollSpy to keep the navigation in sync as readers scroll between them.",
                source: "recipe.html",
                code: `<body data-bs-spy="scroll"
      data-bs-target="#recipe-nav"
      data-bs-smooth-scroll="true">

<a class="nav-link" href="#step-2">
    Step 2 · Add warm water
</a>
<section class="recipe-section" id="step-2">`,
                note: "The target identifies the menu. The link’s href matches the ID of the warm water section. When Step 2 comes into view, ScrollSpy adds the active class to its link, and my CSS turns it green."
            }, {
                topic: "Answer popovers", file: "answers", point: [69, 19],
                title: "Revealing one answer at a time",
                detail: "Each Show answer button stores its own answer. The Bootstrap 6 alpha bundle I used reads these attributes and displays a popover beside the button.",
                source: "recipe.html",
                code: `<button type="button"
    data-bs-toggle="popover"
    data-bs-title="Answer 1"
    data-bs-content="Sifting breaks up clumps so the matcha mixes evenly with the water.">
    Show answer
</button>`,
                note: "The toggle identifies the component. The title and content supply its heading and body. I can reuse the same button pattern for all three questions by changing those two values."
            }]
        },
        {
            label: "Order",
            examples: [{
                topic: "Validation", file: "order", point: [23, 57.3],
                title: "Linking an error to its field",
                detail: "I used Bootstrap’s form validation on the sample order page. The address field needs both a rule for missing input and a message that explains what to fix.",
                source: "order.html",
                code: `<form data-bs-validate>
    <input type="text" id="orderAddress"
        class="form-control" required
        aria-describedby="orderAddressFeedback">
    <div id="orderAddressFeedback"
         class="invalid-feedback">
        Please enter a mailing address.
    </div>
</form>`,
                note: "The required attribute catches an empty field. Bootstrap styles the feedback, and aria-describedby connects the input to the message by ID so a screen reader can announce it. This check cannot verify that the address exists."
            }, {
                topic: "Product menu", file: "menu", point: [68, 29.5],
                title: "A hint, a label and a selected value",
                detail: "Visitors can choose between a kit and matcha powder. I used a Bootstrap combobox with a permanent Product label and an HTML placeholder inside the field.",
                source: "order.html",
                code: `<label for="orderProduct">Product</label>
<div class="combobox"
     data-bs-toggle="combobox"
     data-bs-name="product">
    <input id="orderProduct" required
        class="form-control combobox-input"
        placeholder="Pick a product…">
</div>`,
                note: "The placeholder disappears when the field has a value. Matching for and id keeps the label connected to the input. Each menu button has its own data-bs-value, so the kit and powder have distinct values."
            }]
        }
    ]
};
