import React from 'react';
import { Container, Typography, Box, Card, CardContent } from '@mui/material';
import { Work } from '@mui/icons-material';

const Projects = () => {
  return (
    <Box sx={{ pt: 12, pb: 8 }}>
      <Container maxWidth="lg">
        <Box textAlign="center" sx={{ mb: 8 }}>
          <Work sx={{ fontSize: 60, color: 'primary.main', mb: 2 }} />
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: '2.5rem', md: '3.5rem' },
              fontWeight: 700,
              mb: 3,
              color: 'text.primary',
            }}
          >
            Projects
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
            지금까지 진행한 프로젝트들을 소개합니다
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
              Projects 페이지가 개발될 공간입니다.<br />
              포트폴리오 작품들이 들어갈 예정입니다.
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
                • 프로젝트 썸네일과 스크린샷<br />
                • 사용 기술 스택과 도구<br />
                • 프로젝트 설명과 배경<br />
                • 라이브 데모와 소스 코드 링크<br />
                • 프로젝트별 상세 페이지<br />
                • 카테고리별 필터링 기능
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default Projects;