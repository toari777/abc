import express from 'express';
import Subject from '../models/Subject.js';
import { getKoreanDateString } from '../utils/dateUtils.js';

const router = express.Router();

// 모든 과목 가져오기
router.get('/', async (req, res) => {
  try {
    const subjects = await Subject.find().sort({ createdAt: 1 });

    // 각 과목의 날짜를 확인하고 필요하면 리셋 (한국 시간 기준)
    const today = getKoreanDateString();
    const updatedSubjects = subjects.map(subject => {
      if (subject.lastCheckedDate !== today && subject.isCheckedToday) {
        subject.isCheckedToday = false;
      }
      return subject;
    });


    res.json(updatedSubjects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 새로운 과목 추가
router.post('/', async (req, res) => {
  const subject = new Subject({
    name: req.body.name
  });

  try {
    const newSubject = await subject.save();
    res.status(201).json(newSubject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 과목 체크 토글
router.patch('/:id/toggle', async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id);

    if (!subject) {
      return res.status(404).json({ message: '과목을 찾을 수 없습니다.' });
    }

    const today = getKoreanDateString(); // 한국 시간 기준

    // 오늘 날짜가 아니면 먼저 리셋
    if (subject.lastCheckedDate !== today) {
      subject.isCheckedToday = false;
    }

    // 체크 토글
    subject.isCheckedToday = !subject.isCheckedToday;
    subject.lastCheckedDate = today;

    const updatedSubject = await subject.save();
    res.json(updatedSubject);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// 과목 삭제
router.delete('/:id', async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id);

    if (!subject) {
      return res.status(404).json({ message: '과목을 찾을 수 없습니다.' });
    }

    await subject.deleteOne();
    res.json({ message: '과목이 삭제되었습니다.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;

