import { useState } from 'react';
import axios from 'axios';

import {
  Box,
  Button,
  Container,
  Typography,
  TextField,
  MenuItem,
  Paper,
  CircularProgress,
  Alert,
} from '@mui/material';

function EmailReply() {

  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {

    if (!emailContent.trim()) {
      setError('Please enter the email content.');
      return;
    }

    if (!tone) {
      setError('Please select a tone.');
      return;
    }

    setLoading(true);
    setError('');
    setGeneratedReply('');

    try {
      const response = await axios.post(
        'http://localhost:8080/api/email/generate',
        {
          emailContent: emailContent,
          tone: tone,
        }
      );

      setGeneratedReply(response.data);

    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 5, mb: 5 }}>

      <Paper
        elevation={4}
        sx={{
          p: 4,
          borderRadius: 3,
        }}
      >

        {/* Heading */}
        <Typography
          variant="h4"
          fontWeight="bold"
          textalign="center"
          gutterBottom
        >
          AI Email Reply Generator
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          textalign="center"
          sx={{ mb: 4 }}
        >
          Paste an email, choose your preferred tone, and generate a reply using AI.
        </Typography>

        {/* Email Content */}
        <Typography variant="h6" gutterBottom>
          Email Content
        </Typography>

        <TextField
          fullWidth
          multiline
          rows={7}
          placeholder="Paste the email you received here..."
          value={emailContent}
          onChange={(e) => setEmailContent(e.target.value)}
          sx={{ mb: 3 }}
        />

        {/* Tone Selection */}
        <Typography variant="h6" gutterBottom>
          Select Tone
        </Typography>

        <TextField
          select
          fullWidth
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          sx={{ mb: 3 }}
          label="Email Tone"
        >
          <MenuItem value="professional">Professional</MenuItem>
          <MenuItem value="friendly">Friendly</MenuItem>
          <MenuItem value="formal">Formal</MenuItem>
          <MenuItem value="casual">Casual</MenuItem>
          <MenuItem value="polite">Polite</MenuItem>
          <MenuItem value="confident">Confident</MenuItem>
          <MenuItem value="apologetic">Apologetic</MenuItem>
        </TextField>

        {/* Error Message */}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {typeof error === 'string' ? error : JSON.stringify(error)}
          </Alert>
        )}

        {/* Generate Button */}
        <Button
          fullWidth
          variant="contained"
          size="large"
          onClick={handleSubmit}
          disabled={loading}
          sx={{
            py: 1.5,
            borderRadius: 2,
            textTransform: 'none',
            fontSize: '16px',
          }}
        >
          {loading ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CircularProgress size={22} color="inherit" />
              Generating Reply...
            </Box>
          ) : (
            'Generate Reply'
          )}
        </Button>

        {/* Generated Reply */}
        {generatedReply && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" gutterBottom>
              Generated Reply
            </Typography>

            <TextField
              fullWidth
              multiline
              minRows={6}
              value={generatedReply}
              slotProps={{
                input: {
                  readOnly: true,
                },
              }}
            />
          </Box>
        )}

      </Paper>
    </Container>
  );
}

export default EmailReply;