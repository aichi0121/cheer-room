import AppKit
let size = 512
let image = NSImage(size: NSSize(width: size, height: size))
image.lockFocus()
NSColor(calibratedRed: 0.13, green: 0.09, blue: 0.18, alpha: 1).setFill()
NSBezierPath(roundedRect: NSRect(x: 0, y: 0, width: size, height: size), xRadius: 112, yRadius: 112).fill()
NSColor(calibratedRed: 0.95, green: 0.54, blue: 0.70, alpha: 1).setFill()
let heart = NSBezierPath(); heart.move(to: NSPoint(x: 256, y: 145)); heart.curve(to: NSPoint(x: 145, y: 300), controlPoint1: NSPoint(x: 215, y: 170), controlPoint2: NSPoint(x: 145, y: 220)); heart.curve(to: NSPoint(x: 256, y: 320), controlPoint1: NSPoint(x: 145, y: 370), controlPoint2: NSPoint(x: 220, y: 380)); heart.curve(to: NSPoint(x: 367, y: 300), controlPoint1: NSPoint(x: 292, y: 380), controlPoint2: NSPoint(x: 367, y: 370)); heart.curve(to: NSPoint(x: 256, y: 145), controlPoint1: NSPoint(x: 367, y: 220), controlPoint2: NSPoint(x: 297, y: 170)); heart.close(); heart.fill()
image.unlockFocus()
let bitmap = NSBitmapImageRep(data: image.tiffRepresentation!)!
try bitmap.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: "icon-512.png"))
