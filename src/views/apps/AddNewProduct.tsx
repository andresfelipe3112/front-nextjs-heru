'use client';

import { useState, ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';

// material-ui
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import { CircularProgress } from '@mui/material';

// project-imports
import MainCard from 'components/MainCard';
import { insertProduct } from 'api/products_heru';

// --- CONSTANTS ---
const statuss = [
  { value: 'true', label: 'In Stock' },
  { value: 'false', label: 'Out of Stock' }
];

// ==============================|| ECOMMERCE - ADD PRODUCT ||============================== //

export default function AddNewProduct() {
  const router = useRouter();

  // Form states
  const [name, setName] = useState('Wireless Headphones');
  const [brand, setBrand] = useState('Sony');
  const [offer, setOffer] = useState('Back to School');
  const [description, setDescription] = useState('Noise cancelling wireless headphones');
  const [about, setAbout] = useState('Long battery life, high-quality sound, Bluetooth 5.0');
  const [category, setCategory] = useState('electronics');
  const [colors, setColors] = useState('black, gray');
  const [price, setPrice] = useState(100);
  const [salePrice, setSalePrice] = useState(99.99);
  const [offerPrice, setOfferPrice] = useState(79.99);
  const [quantity, setQuantity] = useState(100);
  const [status, setStatus] = useState('true');
  const [isNew, setIsNew] = useState(30);
  const [discount, setDiscount] = useState(20);
  const [rating, setRating] = useState(4.7);
  const [popularity, setPopularity] = useState(7451239876543210);
  const [gender, setGender] = useState('unisex');
  const [imageUrl, setImageUrl] = useState('https://acdn-us.mitiendanube.com/stores/001/593/734/products/ng-a100bt-rj-angulo-554a80fc2c8cfb6e8316986747330025-640-0.jpg');
  const [isLoading, setLoading] = useState(false);

  const handleCancel = () => {
    router.push(`/apps/e-commerce/product-list`);
  };

  const handleSubmit = async () => {
    if (!name || !category) {
      alert('Please complete the required fields.');
      return;
    }

    const productData = {
      name,
      brand,
      offer,
      description,
      about,
      quantity,
      rating,
      discount,
      salePrice,
      offerPrice,
      gender,
      categories: category.split(',').map(c => c.trim()),
      colors: colors.split(',').map(c => c.trim()),
      popularity,
      date: Date.now(),
      isStock: status === 'true',
      isNew,
      image: imageUrl
    };

    console.log("Sending product data:", productData);
    setLoading(true);
    try {
      await insertProduct(productData);
      router.push('/apps/e-commerce/product-list');
    } catch (error) {
      alert('Failed to create product. Check the console for details.');
      console.error('Error creating product:', error);
    } finally {

    }
  };

  const categoriesAvailable = ['all', 'electronics', 'gaming', 'home', 'clothing'];


  return (
    <MainCard title="Add New Product">
      <Grid container spacing={2}>
        {/* Left Column */}
        <Grid item xs={12} sm={6}>
          <MainCard>
            <Grid container spacing={2} direction="column">
              <Grid item xs={12}>
                <InputLabel required sx={{ mb: 1 }}>Product Name</InputLabel>
                <TextField placeholder="e.g., Canon EOS Camera" fullWidth value={name} onChange={(e) => setName(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <InputLabel sx={{ mb: 1 }}>Brand</InputLabel>
                <TextField placeholder="e.g., Sony" fullWidth value={brand} onChange={(e) => setBrand(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <InputLabel sx={{ mb: 1 }}>Offer</InputLabel>
                <TextField placeholder="e.g., Back to School" fullWidth value={offer} onChange={(e) => setOffer(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <InputLabel sx={{ mb: 1 }}>Description</InputLabel>
                <TextField placeholder="Add a detailed description" multiline rows={3} fullWidth value={description} onChange={(e) => setDescription(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <InputLabel sx={{ mb: 1 }}>About</InputLabel>
                <TextField placeholder="e.g., Long battery life..." multiline rows={3} fullWidth value={about} onChange={(e) => setAbout(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <InputLabel required sx={{ mb: 1 }}>Categories (comma separated)</InputLabel>
                <TextField select fullWidth value={category} onChange={(e) => setCategory(e.target.value)}>
                  {categoriesAvailable.map((cat) => (
                    <MenuItem key={cat} value={cat}>
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </MenuItem>
                  ))}
                </TextField>

              </Grid>
              <Grid item xs={12}>
                <InputLabel sx={{ mb: 1 }}>Colors (comma separated)</InputLabel>
                <TextField placeholder="e.g., black, gray" fullWidth value={colors} onChange={(e) => setColors(e.target.value)} />
              </Grid>
            </Grid>
          </MainCard>
        </Grid>

        {/* Right Column */}
        <Grid item xs={12} sm={6}>
          <MainCard>
            <Grid container spacing={2} direction="column">
              <Grid item xs={12}>
                <InputLabel sx={{ mb: 1 }}>Quantity</InputLabel>
                <TextField type="number" fullWidth value={quantity} onChange={(e) => setQuantity(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <InputLabel sx={{ mb: 1 }}>Rating</InputLabel>
                <TextField type="number" fullWidth value={rating} onChange={(e) => setRating(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <InputLabel sx={{ mb: 1 }}>Discount (%)</InputLabel>
                <TextField type="number" fullWidth value={discount} onChange={(e) => setDiscount(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <InputLabel sx={{ mb: 1 }}>Sale Price</InputLabel>
                <TextField type="number" fullWidth value={salePrice} onChange={(e) => setSalePrice(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <InputLabel sx={{ mb: 1 }}>Offer Price</InputLabel>
                <TextField type="number" fullWidth value={offerPrice} onChange={(e) => setOfferPrice(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <InputLabel sx={{ mb: 1 }}>Gender</InputLabel>
                <TextField fullWidth value={gender} onChange={(e) => setGender(e.target.value)} />
              </Grid>
              <Grid item xs={12}>
                <InputLabel sx={{ mb: 1 }}>Status</InputLabel>
                <TextField select fullWidth value={status} onChange={(e) => setStatus(e.target.value)}>
                  {statuss.map((option) => (
                    <MenuItem key={option.value} value={option.value}>
                      {option.label}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12}>
                <InputLabel sx={{ mb: 1 }}>Image URL</InputLabel>
                <TextField
                  placeholder="https://example.com/image.jpg"
                  fullWidth
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />
                <Typography variant="caption" sx={{ color: 'text.secondary', mt: 1, display: 'block' }}>
                  * Recommended resolution: 640×640px
                </Typography>
              </Grid>
              <Grid item xs={12}>
                {isLoading ? <CircularProgress /> : (
                  <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt: 2 }}>
                    <Button variant="outlined" color="secondary" onClick={handleCancel}>
                      Cancel
                    </Button>
                    <Button variant="contained" color="primary" onClick={handleSubmit}>
                      Add Product
                    </Button>
                  </Stack>
                )}
              </Grid>
            </Grid>
          </MainCard>
        </Grid>
      </Grid>
    </MainCard>
  );
}
