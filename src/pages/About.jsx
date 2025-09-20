import React from 'react';
import { Container, Typography, Box, Card, CardContent } from '@mui/material';
import { Person } from '@mui/icons-material';

const About = () => {
  return (
    <Box sx={{ pt: 12, pb: 8 }}>
      <Container maxWidth="lg">
        <Box textAlign="center" sx={{ mb: 8 }}>
          <Person sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontWeight: 700,
              mb: 3,
              color: 'text.primary',
            }}
          >
            About Me
          </Typography>
          <Typography
            variant="h5"
            sx={{
              color: 'text.secondary',
              maxWidth: 600,
              mx: 'auto',
              lineHeight: 1.6,
            }}
          >
            개발자로서의 여정과 경험을 소개합니다
          </Typography>
        </Box>

        <Card
          elevation={3}
          sx={{
            p: 6,
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'grey.200',
            backgroundColor: 'background.paper',
          }}
        >
          <CardContent>
            <Typography
              variant="h4"
              sx={{
                textAlign: 'center',
                mb: 4,
                color: 'primary.main',
                fontWeight: 600,
              }}
            >
              🚧 개발 예정 공간 🚧
            </Typography>

            <Typography
              variant="h6"
              sx={{
                textAlign: 'center',
                lineHeight: 1.8,
                color: 'text.secondary',
                mb: 4,
              }}
            >
              About Me 페이지가 개발될 공간입니다.<br />
              상세한 자기소개가 들어갈 예정입니다.
            </Typography>

            <Box
              sx={{
                backgroundColor: 'secondary.main',
                p: 4,
                borderRadius: 2,
                textAlign: 'center',
              }}
            >
              <Typography variant="body1" sx={{ color: 'text.secondary' }}>
                ✨ 향후 추가될 내용들:<br />
                • 개인적인 배경과 경험<br />
                • 개발 철학과 가치관<br />
                • 기술적 관심사와 학습 여정<br />
                • 취미와 개인적인 이야기<br />
                • 커리어 목표와 비전
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default About;