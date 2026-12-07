# Port batches

Every shadcn component (64, from `apps/v4/registry/bases/base/ui`) plus every Untitled UI component in `Codebase/untitled-ui` that shadcn lacks (17). Where both have one, Untitled's look and behaviour win; the shadcn name and API stay. Total 81: Button and Card are done, 79 to go, in 10 batches. Riskiest first. Each component follows "How every component is built" in `handover.md`.

Untitled source is in brackets where it replaces shadcn's.

1. Dialog [modals], Popover [select/popover], Tooltip, Dropdown Menu [dropdown], Context Menu [dropdown], Select, Combobox, Native Select [select-native]
2. Sheet [slideout-menus], Drawer, Alert Dialog, Hover Card, Toast, Sonner, Command, Menubar
3. Input, Label, Field [form, hint-text], Input Group, Input OTP [pin-input], Textarea, Checkbox, Radio Group [radio-buttons]
4. Switch [toggle], Slider, Toggle, Toggle Group, Tabs, Accordion, Collapsible, Separator
5. Avatar, Badge [badges], Badge Group, Button Group, Close Button, Social Button, App Store Button, Tag [tags]
6. Progress [progress-indicators], Progress Circle, Spinner [loading-indicator], Skeleton, Alert, Empty [empty-state], Kbd, Aspect Ratio
7. Table, Pagination, Breadcrumb, Navigation Menu, Navbar [header-navigation], Sidebar [app-navigation], Scroll Area, Resizable
8. Calendar [date-picker/calendar], Date Picker, Date Range Picker, Date Input [input-date], Number Input, Payment Input, Tag Input [input-tags], Multi Select
9. Tag Select, File Input [input-file], File Upload [file-upload], Carousel, Chart [charts], Item, Direction
10. Code Block, Message, Message Scroller, Bubble, Attachment, Marker, Questionnaire, Trace

## Added after batch 10 (David: "port all components")

Untitled components outside the original 81 (foundations and shared assets). Logos and icon sets (`foundations/logo`, `payment-icons`, `social-icons`, `integration-icons`) are assets, not components, and are not ported.

11. Featured Icon [foundations/featured-icon], Rating Badge, Rating Stars, Dot Icon, Play Button Icon, Button Utility [buttons/button-utility], File Upload Trigger [file-upload-trigger]
12. Credit Card [shared-assets/credit-card], QR Code (needs `qr-code-styling`; David's "port all" covers it), Section Divider, Background Patterns, iPhone Mockup, Illustrations
