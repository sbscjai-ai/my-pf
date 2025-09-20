import React from 'react';
import { Container, Typography, Box, Card, CardContent, Button, Grid } from '@mui/material';
import { Code, Person, Work, Email, Timeline } from '@mui/icons-material';

const Home = () => {
  const sections = [
    {
      id: 'hero',
      title: 'Hero Section',
      icon: <Person sx={{ fontSize: 40, color: 'primary.main' }} />,
      content: '여기는 Hero 섹션입니다. 메인 비주얼, 이름, 간단 소개가 들어갈 예정입니다.',
      bgColor: 'primary.main',
      textColor: 'white',
    },
    {
      id: 'about',
      title: 'About Me Section',
      icon: <Person sx={{ fontSize: 40, color: 'warning.main' }} />,
      content: '여기는 About Me 섹션입니다. 간단한 자기소개와 \'더 알아보기\' 버튼이 들어갈 예정입니다.',
      bgColor: 'background.paper',
      textColor: 'text.primary',
    },
    {
      id: 'skills',
      title: 'Skill Tree Section',
      icon: <Timeline sx={{ fontSize: 40, color: 'success.main' }} />,
      content: '여기는 Skill Tree 섹션입니다. 기술 스택을 트리나 프로그레스바로 시각화할 예정입니다.',
      bgColor: 'secondary.main',
      textColor: 'text.primary',
    },
    {
      id: 'projects',
      title: 'Projects Section',
      icon: <Work sx={{ fontSize: 40, color: 'info.main' }} />,
      content: '여기는 Projects 섹션입니다. 대표작 썸네일 3-4개와 \'더 보기\' 버튼이 들어갈 예정입니다.',
      bgColor: 'background.paper',
      textColor: 'text.primary',
    },
    {
      id: 'contact',
      title: 'Contact Section',
      icon: <Email sx={{ fontSize: 40, color: 'error.main' }} />,
      content: '여기는 Contact 섹션입니다. 연락처, SNS, 간단한 메시지 폼이 들어갈 예정입니다.',
      bgColor: 'grey.100',
      textColor: 'text.primary',
    },
  ];

  return (
    <Box sx={{ pt: 8 }}>
      {sections.map((section, index) => (
        <Box
          key={section.id}
          id={section.id}
          className="section"
          sx={{
            backgroundColor: section.bgColor,
            py: { xs: 6, md: 10 },
            position: 'relative',
            '&::before': index === 0 ? {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: index === 0 ? 'linear-gradient(135deg, rgba(74, 108, 247, 0.9), rgba(49, 130, 206, 0.8))' : 'none',
              zIndex: 0,
            } : {},
          }}
        >
          <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
            {index === 0 ? (
              // Hero 섹션 (특별한 레이아웃)
              <Box textAlign="center" color={section.textColor}>
                <Box sx={{ mb: 4 }}>
                  {section.icon}
                </Box>
                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: '2.5rem', md: '4rem' },
                    fontWeight: 700,
                    mb: 3,
                    color: 'inherit',
                  }}
                >
                  {section.title}
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    mb: 4,
                    color: 'rgba(255, 255, 255, 0.9)',
                    maxWidth: 600,
                    mx: 'auto',
                    lineHeight: 1.6,
                  }}
                >
                  {section.content}
                </Typography>
                <Button
                  variant="contained"
                  size="large"
                  sx={{
                    backgroundColor: 'white',
                    color: 'primary.main',
                    px: 4,
                    py: 2,
                    fontSize: '1.1rem',
                    '&:hover': {
                      backgroundColor: 'grey.100',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  더 알아보기
                </Button>
              </Box>
            ) : (
              // 일반 섹션들
              <Box>
                <Box textAlign="center" sx={{ mb: 6 }}>
                  <Box sx={{ mb: 2 }}>
                    {section.icon}
                  </Box>
                  <Typography
                    variant="h2"
                    sx={{
                      fontSize: { xs: '2rem', md: '3rem' },
                      fontWeight: 600,
                      mb: 2,
                      color: section.textColor,
                    }}
                  >
                    {section.title}
                  </Typography>
                </Box>

                <Grid container justifyContent="center">
                  <Grid item xs={12} md={8}>
                    <Card
                      elevation={4}
                      sx={{
                        p: 4,
                        textAlign: 'center',
                        borderRadius: 3,
                        border: '1px solid',
                        borderColor: 'grey.200',
                        '&:hover': {
                          transform: 'translateY(-4px)',
                          boxShadow: 6,
                        },
                        transition: 'all 0.3s ease-in-out',
                      }}
                    >
                      <CardContent>
                        <Typography
                          variant="h6"
                          sx={{
                            mb: 3,
                            lineHeight: 1.8,
                            color: 'text.secondary',
                            fontSize: { xs: '1rem', md: '1.25rem' },
                          }}
                        >
                          {section.content}
                        </Typography>

                        {section.id === 'about' && (
                          <Button
                            variant="outlined"
                            color="primary"
                            size="large"
                            sx={{ mt: 2 }}
                          >
                            더 알아보기
                          </Button>
                        )}

                        {section.id === 'projects' && (
                          <Button
                            variant="outlined"
                            color="primary"
                            size="large"
                            sx={{ mt: 2 }}
                          >
                            더 보기
                          </Button>
                        )}

                        {section.id === 'contact' && (
                          <Button
                            variant="contained"
                            color="primary"
                            size="large"
                            sx={{ mt: 2 }}
                          >
                            연락하기
                          </Button>
                        )}
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>
              </Box>
            )}
          </Container>
        </Box>
      ))}
    </Box>
  );
};

export default Home;