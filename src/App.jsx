import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [productName, setProductName] = useState('')
  const [generatedContent, setGeneratedContent] = useState(null)
  const [copiedSection, setCopiedSection] = useState('')

  // Sample product templates for demonstration
  const productTemplates = {
    electronics: {
      adjectives: ['innovative', 'cutting-edge', 'premium', 'advanced', 'high-performance'],
      benefits: ['enhanced productivity', 'seamless connectivity', 'superior quality', 'lasting durability'],
      features: ['state-of-the-art technology', 'user-friendly design', 'energy-efficient performance']
    },
    fashion: {
      adjectives: ['stylish', 'trendy', 'elegant', 'comfortable', 'versatile'],
      benefits: ['perfect fit', 'all-day comfort', 'effortless style', 'confidence boost'],
      features: ['premium materials', 'expert craftsmanship', 'timeless design']
    },
    home: {
      adjectives: ['functional', 'beautiful', 'durable', 'space-saving', 'modern'],
      benefits: ['enhanced living', 'organized space', 'improved comfort', 'added convenience'],
      features: ['thoughtful design', 'quality construction', 'versatile functionality']
    },
    beauty: {
      adjectives: ['luxurious', 'nourishing', 'radiant', 'professional', 'gentle'],
      benefits: ['glowing skin', 'enhanced beauty', 'long-lasting results', 'spa-like experience'],
      features: ['natural ingredients', 'dermatologist-tested', 'cruelty-free formula']
    }
  }

  const generateContent = (name) => {
    if (!name.trim()) {
      setGeneratedContent(null)
      return
    }

    // Determine product category (simplified logic)
    const category = determineCategory(name.toLowerCase())
    const template = productTemplates[category] || productTemplates.electronics

    const adjective = template.adjectives[Math.floor(Math.random() * template.adjectives.length)]
    const benefit = template.benefits[Math.floor(Math.random() * template.benefits.length)]
    const feature = template.features[Math.floor(Math.random() * template.features.length)]

    // Generate SEO Title (max 60 chars)
    const seoTitle = `${adjective.charAt(0).toUpperCase() + adjective.slice(1)} ${name} - Premium Quality`
    const truncatedTitle = seoTitle.length > 60 ? seoTitle.substring(0, 57) + '...' : seoTitle

    // Generate Short Description
    const shortDesc = `Experience ${benefit} with our ${adjective} ${name}. ${feature.charAt(0).toUpperCase() + feature.slice(1)} meets exceptional value.`

    // Generate Long Description
    const longDesc = `Transform your experience with our premium ${name}, expertly crafted to deliver ${benefit}. This ${adjective} product features ${feature} that sets it apart from ordinary alternatives. Whether you're looking for reliability, style, or performance, this ${name} exceeds expectations. Backed by our commitment to quality and customer satisfaction, it's the perfect choice for those who demand excellence. Invest in ${benefit} and discover why thousands of satisfied customers choose our ${name}.`

    // Generate Hashtags
    const baseHashtags = ['#Premium', '#Quality', '#BestDeals', '#OnlineShopping', '#CustomerChoice']
    const productHashtags = [
      `#${name.replace(/\s+/g, '')}`,
      `#${adjective.charAt(0).toUpperCase() + adjective.slice(1)}`,
      `#${category.charAt(0).toUpperCase() + category.slice(1)}`
    ]
    const hashtags = [...baseHashtags, ...productHashtags].slice(0, 10)

    setGeneratedContent({
      seoTitle: truncatedTitle,
      shortDescription: shortDesc,
      longDescription: longDesc,
      hashtags: hashtags
    })
  }

  const determineCategory = (name) => {
    if (name.includes('phone') || name.includes('laptop') || name.includes('electronic') || name.includes('tech')) return 'electronics'
    if (name.includes('shirt') || name.includes('dress') || name.includes('fashion') || name.includes('clothing')) return 'fashion'
    if (name.includes('chair') || name.includes('table') || name.includes('home') || name.includes('furniture')) return 'home'
    if (name.includes('cream') || name.includes('makeup') || name.includes('beauty') || name.includes('skincare')) return 'beauty'
    return 'electronics'
  }

  const copyToClipboard = (text, section) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedSection(section)
      setTimeout(() => setCopiedSection(''), 2000)
    })
  }

  const copyAllContent = () => {
    if (!generatedContent) return
    
    const allContent = `SEO Title: ${generatedContent.seoTitle}

Short Description: ${generatedContent.shortDescription}

Long Description: ${generatedContent.longDescription}

Hashtags: ${generatedContent.hashtags.join(' ')}`

    copyToClipboard(allContent, 'all')
  }

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      generateContent(productName)
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [productName])

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>E-commerce Copywriter</h1>
          <p>Generate engaging, SEO-optimized product content instantly</p>
        </header>

        <div className="input-section">
          <div className="input-group">
            <label htmlFor="productName">Product Name</label>
            <input
              type="text"
              id="productName"
              placeholder="Enter your product name (e.g., Wireless Bluetooth Headphones)"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="product-input"
            />
            {productName && (
              <div className="input-hint">
                Generating content for: <strong>{productName}</strong>
              </div>
            )}
          </div>
        </div>

        {generatedContent && (
          <div className="content-sections">
            <div className="section-header">
              <h2>Generated Content</h2>
              <button 
                className="copy-all-btn"
                onClick={copyAllContent}
              >
                {copiedSection === 'all' ? '✓ Copied All!' : 'Copy All Content'}
              </button>
            </div>

            <div className="content-grid">
              <div className="content-card">
                <div className="card-header">
                  <h3>1. SEO Title</h3>
                  <div className="char-counter">
                    {generatedContent.seoTitle.length}/60
                  </div>
                </div>
                <div className="content-text">
                  {generatedContent.seoTitle}
                </div>
                <button 
                  className="copy-btn"
                  onClick={() => copyToClipboard(generatedContent.seoTitle, 'title')}
                >
                  {copiedSection === 'title' ? '✓ Copied!' : 'Copy'}
                </button>
              </div>

              <div className="content-card">
                <div className="card-header">
                  <h3>2. Short Description</h3>
                </div>
                <div className="content-text">
                  {generatedContent.shortDescription}
                </div>
                <button 
                  className="copy-btn"
                  onClick={() => copyToClipboard(generatedContent.shortDescription, 'short')}
                >
                  {copiedSection === 'short' ? '✓ Copied!' : 'Copy'}
                </button>
              </div>

              <div className="content-card long-desc">
                <div className="card-header">
                  <h3>3. Long Description</h3>
                </div>
                <div className="content-text">
                  {generatedContent.longDescription}
                </div>
                <button 
                  className="copy-btn"
                  onClick={() => copyToClipboard(generatedContent.longDescription, 'long')}
                >
                  {copiedSection === 'long' ? '✓ Copied!' : 'Copy'}
                </button>
              </div>

              <div className="content-card">
                <div className="card-header">
                  <h3>4. Hashtags</h3>
                  <div className="hashtag-count">
                    {generatedContent.hashtags.length} tags
                  </div>
                </div>
                <div className="content-text hashtags">
                  {generatedContent.hashtags.join(' ')}
                </div>
                <button 
                  className="copy-btn"
                  onClick={() => copyToClipboard(generatedContent.hashtags.join(' '), 'hashtags')}
                >
                  {copiedSection === 'hashtags' ? '✓ Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="regenerate-section">
              <button 
                className="regenerate-btn"
                onClick={() => generateContent(productName)}
              >
                🔄 Generate New Variations
              </button>
              <p className="regenerate-hint">
                Click to generate different content variations for A/B testing
              </p>
            </div>
          </div>
        )}

        {!productName && (
          <div className="placeholder">
            <div className="placeholder-content">
              <h3>Ready to Create Amazing Product Content?</h3>
              <p>Enter your product name above to generate professional, SEO-optimized copy that converts visitors into customers.</p>
              <div className="features-list">
                <div className="feature">✓ SEO-optimized titles under 60 characters</div>
                <div className="feature">✓ Compelling short descriptions</div>
                <div className="feature">✓ Persuasive long descriptions</div>
                <div className="feature">✓ Relevant hashtags for social media</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default App