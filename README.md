# Travel Bliss 2 🌍✈️

Professional travel and adventure booking website inspired by modern travel platforms.

## Features

- 🎨 **Modern Design** - Clean, responsive design with nature-inspired green color scheme
- 🌄 **Hero Section** - Eye-catching hero with adventure imagery
- 🚣 **Trip Categories** - Canoe & Kayak, Road Trips, Hiking, Vespa Tours, Camping, Winter Sports
- 🌍 **Destinations** - Europe, Asia & Middle East, Africa, Americas
- 💼 **Featured Trips** - Grid layout showcasing adventures with pricing
- ⭐ **Brand Values** - Adventurous, Affordable, Meticulously Planned, Responsible
- 📧 **Newsletter Signup** - Multi-language subscription form
- 🌐 **Multi-language Support** - English, O'zbek, Русский
- 📱 **Fully Responsive** - Works on all devices

## Technologies Used

- HTML5
- CSS3 (Flexbox & Grid)
- Vanilla JavaScript
- Google Fonts (Poppins)

## Project Structure

```
Travel-Bliss-2/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Styling
├── js/
│   └── script.js       # JavaScript functionality
├── images/             # Image assets (placeholder)
└── README.md           # Project documentation
```

## Getting Started

1. Clone this repository:
```bash
git clone https://github.com/HASAN/Travel-Bliss-2.git
```

2. Open `index.html` in your web browser

3. No build process required - it's pure HTML, CSS, and JavaScript!

## Features Breakdown

### Navigation
- Sticky navigation bar
- Language selector (EN, UZ, RU)
- Quick "Book Now" button

### Hero Section
- Full-width background image
- "UNLOCK YOUR ADVENTURE" call-to-action
- Smooth scroll to trips section

### Trip Categories
- 6 different travel themes
- Hover effects and animations
- Icon-based design

### Destinations
- 4 major regions
- Trip count per region
- Country highlights

### Featured Trips
- 6 adventure packages
- Pricing information
- Duration badges
- "Popular", "New", "Sale" tags

### Brand Values
- 4 core principles
- Customer rating display (4.8/5)

### Newsletter
- Email subscription
- Name and language preferences
- Form validation

### Footer
- Quick links
- Contact information
- Social media links
- Payment methods

## Customization

### Changing Colors
Edit the CSS variables in `css/style.css`:
```css
/* Main green color: #2d8659 */
/* Hover green: #236b46 */
/* Light green: #3fa670 */
```

### Adding New Trips
Add new trip cards in `index.html` within the `.trips-grid` section:
```html
<div class="trip-card">
    <div class="trip-image" style="background: url('your-image.jpg') center/cover;">
        <span class="trip-badge">New</span>
    </div>
    <div class="trip-content">
        <h3>Your Trip Name</h3>
        <p class="trip-duration">📅 X days</p>
        <p class="trip-description">Description here</p>
        <div class="trip-footer">
            <span class="trip-price">From €XXX</span>
            <button class="btn-secondary">View Details</button>
        </div>
    </div>
</div>
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] Backend integration for bookings
- [ ] User authentication
- [ ] Payment gateway integration
- [ ] Search and filter functionality
- [ ] Trip detail pages
- [ ] Review system
- [ ] Admin dashboard
- [ ] Database integration
- [ ] API for trip management

## Credits

- Design inspired by [Travelbase.world](https://travelbase.world/)
- Images from Unsplash
- Icons: Emoji (Unicode)

## License

This project is open source and available under the MIT License.

## Contact

For questions or suggestions:
- Email: info@travelbliss2.com
- Phone: +998 90 123 45 67
- Location: Tashkent, Uzbekistan

---

**Made with ❤️ by HASAN**

*Your next adventure is calling!* 🌟